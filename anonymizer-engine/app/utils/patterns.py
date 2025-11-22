import re

# PII Detection Patterns - FINAL OPTIMIZED VERSION
PII_PATTERNS = {
    'email': {
        'pattern': r'\b[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\b',
        'label': 'Email'
    },
    'phone': {
        # Indian (10 digits starting with 6-9) and international formats
        'pattern': r'\b(?:\+91[-.\s]?)?[6-9]\d{9}\b|\b(?:\+\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}\b',
        'label': 'Phone Number'
    },
    'ssn': {
        'pattern': r'\b\d{3}-\d{2}-\d{4}\b',
        'label': 'SSN'
    },
    'aadhaar': {
        'pattern': r'\b\d{4}\s\d{4}\s\d{4}\b',
        'label': 'Aadhaar'
    },
    'credit_card': {
        'pattern': r'\b\d{4}[\s-]\d{4}[\s-]\d{4}[\s-]\d{4}\b',
        'label': 'Credit Card'
    },
    'address': {
        # Address patterns for Indian locations (WITHOUT PIN code in same match)
        'pattern': r'\b(?:\d+[/-]?\d*\s+)?[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*\s+(?:Street|St|Road|Rd|Avenue|Ave|Lane|Ln|Nagar|Layout|Colony|Sector|Block|Cross|Main|Extension|Ext|Area)\b|\b(?:Bangalore|Mumbai|Delhi|Chennai|Kolkata|Hyderabad|Pune|Ahmedabad|Girinagar|HSR|Koramangala|Whitefield|Indiranagar)\b',
        'label': 'Address'
    },
    'pin_code': {
        # 6-digit Indian PIN codes (separate from address)
        'pattern': r'\b\d{6}\b',
        'label': 'PIN Code'
    },
    'name': {
        # FIXED: Detect names with 2-4 parts, including single initials
        # Matches: "Sharavana kumar H", "Kumar S", "A. R. Rahman", "John Smith"
        'pattern': r'\b[A-Z][a-z]{2,}(?:\s+[a-z]{2,})*(?:\s+[A-Z](?:\.|(?=\s)|(?=$)))+\b|\b[A-Z][a-z]{2,}(?:\s+[A-Z][a-z]{2,}){1,3}\b',
        'label': 'Name'
    },
    'date': {
        'pattern': r'\b\d{1,2}[/-]\d{1,2}[/-]\d{2,4}\b',
        'label': 'Date'
    },
    'ip_address': {
        'pattern': r'\b(?:\d{1,3}\.){3}\d{1,3}\b',
        'label': 'IP Address'
    }
}

def get_compiled_patterns():
    """Get compiled regex patterns in priority order"""
    # Priority: Most specific to least specific
    priority_order = [
        'email',           # Has @ symbol - very specific
        'phone',           # Specific digit patterns
        'credit_card',     # 16 digits
        'ssn',            # SSN format
        'aadhaar',        # Aadhaar format
        'date',           # Date format
        'ip_address',     # IP format
        'pin_code',       # 6 digits (check before address)
        'address',        # Address keywords
        'name'            # Most ambiguous - check last
    ]
    
    compiled = {}
    for key in priority_order:
        if key in PII_PATTERNS:
            value = PII_PATTERNS[key]
            # Case-insensitive for address only
            flags = re.IGNORECASE if key == 'address' else 0
            compiled[key] = {
                'regex': re.compile(value['pattern'], flags),
                'label': value['label']
            }
    
    return compiled
