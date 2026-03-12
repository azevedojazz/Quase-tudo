$files = Get-ChildItem -Path "src" -Recurse -Filter *.tsx
foreach ($file in $files) {
    $content = Get-Content $file.FullName
    
    # Substituir bg-white solto por bg-surface
    $content = $content -replace '\bbg-white\b(?!/)', 'bg-surface'
    
    # Substituir bg-white/ com opacidade por bg-surface/
    $content = $content -replace '\bbg-white/(\d+)', 'bg-surface/$1'
    
    # Substituir hover:bg-white por hover:bg-surface
    $content = $content -replace '\bhover:bg-white\b', 'hover:bg-surface'
    
    Set-Content -Path $file.FullName -Value $content
}
Write-Host "Replacement complete!"
