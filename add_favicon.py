import glob

favicon_link = '    <link rel="icon" type="image/svg+xml" href="favicon.svg">\n'

for file_path in glob.glob('*.html'):
    with open(file_path, 'r') as file:
        content = file.read()
    
    if 'rel="icon"' not in content:
        # Find </head> or just append after <head>
        content = content.replace('<head>', '<head>\n' + favicon_link)
        
        with open(file_path, 'w') as file:
            file.write(content)

print("Favicon added to all HTML files.")
