for mod in ['fitz', 'pdf2image', 'pypdf', 'PIL']:
    try:
        __import__(mod)
        print('Available:', mod)
    except ImportError:
        print('Not available:', mod)
