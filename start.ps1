$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$mariadb = Get-ChildItem 'C:\Program Files\MariaDB*\bin\mariadbd.exe' | Select-Object -First 1
if (-not $mariadb) { throw 'MariaDB is not installed. Run: winget install MariaDB.Server' }
$php = (Get-Command php -ErrorAction SilentlyContinue).Source
if (-not $php) { $php = (Get-ChildItem "$env:LOCALAPPDATA\Microsoft\WinGet\Packages" -Filter php.exe -Recurse | Select-Object -First 1).FullName }
if (-not $php) { throw 'PHP is not installed. Run: winget install PHP.PHP.8.3' }

if (-not (Get-Process mariadbd -ErrorAction SilentlyContinue)) {
    Start-Process $mariadb.FullName -ArgumentList "--defaults-file=`"$root\database\data\my.ini`"" -WindowStyle Hidden
    Start-Sleep 5
}
Write-Host 'Moon Berry: http://localhost:8000  Admin: http://localhost:8000/admin/'
& $php -S localhost:8000 -t $root "$root\router.php"
