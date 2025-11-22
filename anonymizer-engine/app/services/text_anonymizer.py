from app.services.pii_detector import pii_detector
from app.services.fake_data_generator import fake_data_generator
from typing import Dict, Any

class TextAnonymizer:
    def __init__(self):
        self.detector = pii_detector
        self.faker = fake_data_generator
    
    def anonymize(self, text: str) -> Dict[str, Any]:
        """Anonymize text by detecting and replacing PII"""
        entities = self.detector.detect(text)
        
        if not entities:
            return {
                'anonymized_text': text,
                'entities': [],
                'total_count': 0
            }
        
        # Sort entities by position (reverse order for replacement)
        sorted_entities = sorted(entities, key=lambda x: x['start'], reverse=True)
        
        anonymized_text = text
        entity_summary = []
        
        # Replace from end to start to maintain positions
        for entity in sorted_entities:
            original_value = entity['value']
            pii_type = entity['type']
            start = entity['start']
            end = entity['end']
            
            # Get replacement
            replacement = self._get_replacement(pii_type, original_value)
            
            # Replace in text
            anonymized_text = anonymized_text[:start] + replacement + anonymized_text[end:]
            
            # Add to summary (avoid duplicates)
            if not any(e['type'] == pii_type and e['original'] == original_value for e in entity_summary):
                entity_summary.append({
                    'type': pii_type,
                    'label': entity['label'],
                    'original': original_value,
                    'anonymized': replacement
                })
        
        return {
            'anonymized_text': anonymized_text,
            'entities': entity_summary,
            'total_count': len(entity_summary)
        }
    
    def _get_replacement(self, pii_type: str, original: str) -> str:
        """Get replacement value based on PII type"""
        replacements = {
            'email': lambda x: self.faker.get_fake_email(x),
            'phone': lambda x: self.faker.get_fake_phone(x),
            'ssn': lambda x: self.faker.get_fake_ssn(x),
            'aadhaar': lambda x: 'XXXX XXXX XXXX',
            'credit_card': lambda x: self.faker.get_fake_credit_card(x),
            'name': lambda x: self.faker.get_fake_name(),
            'address': lambda x: self.faker.get_fake_address(),
            'date': lambda x: self.faker.get_fake_date(),
            'ip_address': lambda x: self.faker.get_fake_ip(),
            'pin_code': lambda x: self.faker.get_fake_zip()
        }
        
        replacement_func = replacements.get(pii_type)
        if replacement_func:
            return replacement_func(original)
        
        return '[REDACTED]'

text_anonymizer = TextAnonymizer()
