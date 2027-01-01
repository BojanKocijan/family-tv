"""Check the first HLS document of each saved URL. Never follow media links."""
import concurrent.futures
import datetime
import os
from pathlib import Path
import re
import subprocess
import time


def check(url):
    for attempt in range(2):
        if attempt:
            time.sleep(2)
        result = subprocess.run(
            ['curl', '-q', '--silent', '--fail', '--location', '--max-redirs', '4',
             '--proto', '=https,http', '--proto-redir', '=https,http',
             '--connect-timeout', '5', '--max-time', '12', '--max-filesize', '1048576',
             '--write-out', '%{stderr}%{http_code}', '--', url], capture_output=True)
        if result.returncode:
            code = result.stderr.decode(errors='ignore').strip()
            status = 'HTTP ' + code if re.fullmatch('[45][0-9]{2}', code) else 'curl ' + str(result.returncode)
        else:
            body = result.stdout.decode('utf-8-sig', 'replace').strip()
            if not body.startswith('#EXTM3U') or not re.search(r'(?m)^#EXT(?:-X-STREAM-INF|INF):', body):
                status = 'Nema HLS liste'
            elif '#EXT-X-ENDLIST' in body:
                status = 'Prenos završen'
            elif not any(x.strip() and not x.startswith('#') for x in body.splitlines()):
                status = 'Prazna HLS lista'
            else:
                return 'OK'
    return status


def main():
    lines = Path('tv.m3u').read_text(encoding='utf-8').splitlines()
    channels = [line for line in lines if line.strip() and not line.startswith('#')]
    names = [line.split(',', 1)[1] for line in lines if line.startswith('#EXTINF:')]
    if len(channels) != len(names) or not channels or not all(
            link.startswith(('https://', 'http://')) for link in channels):
        raise SystemExit('Neispravan format M3U')
    with concurrent.futures.ThreadPoolExecutor(6) as pool:
        results = list(pool.map(check, channels))
    date = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%d %H:%M UTC')
    summary = [f'# Family TV · {date}', '',
               f'Odgovor sa HLS listom je dalo **{results.count("OK")} od {len(names)}** izvora.',
               '', 'Provera obuhvata samo početni HLS dokument. Slika, zvuk, prava gledanja i dostupnost u drugim zemljama nisu testirani.',
               'Greška može biti privremena ili zavisiti od mreže. Nijedan kanal se ne briše.', '',
               '| Kanal | Odgovor |', '|---|---|']
    for name, result in sorted(zip(names, results), key=lambda pair: pair[1] == 'OK'):
        summary.append(f'| {name} | {result} |')
    report = '\n'.join(summary) + '\n'
    print(report)
    if os.getenv('GITHUB_STEP_SUMMARY'):
        with open(os.environ['GITHUB_STEP_SUMMARY'], 'a', encoding='utf-8') as file:
            file.write(report)
    if 'OK' not in results:
        raise SystemExit('Nijedan izvor nije odgovorio očekivanim formatom.')


if __name__ == '__main__':
    main()
