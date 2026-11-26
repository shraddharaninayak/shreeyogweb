for mod in ['playwright', 'selenium']:
    try:
        __import__(mod)
        print('Available:', mod)
    except ImportError:
        print('Not available:', mod)
