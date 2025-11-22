from app.utils.patterns import get_compiled_patterns
from typing import List, Dict, Any

class PIIDetector:
    def __init__(self):
        self.patterns = get_compiled_patterns()
    
    def detect(self, text: str) -> List[Dict[str, Any]]:
        """Detect PII entities in text, avoiding overlaps"""
        entities = []
        seen_ranges = []  # Track character ranges to avoid overlaps
        
        for pii_type, config in self.patterns.items():
            regex = config['regex']
            label = config['label']
            
            for match in regex.finditer(text):
                start = match.start()
                end = match.end()
                value = match.group(0).strip()
                
                # Skip if this range overlaps with already detected PII
                overlaps = False
                for seen_start, seen_end in seen_ranges:
                    if not (end <= seen_start or start >= seen_end):
                        overlaps = True
                        break
                
                if not overlaps and value:
                    entities.append({
                        'type': pii_type,
                        'label': label,
                        'value': value,
                        'start': start,
                        'end': end
                    })
                    seen_ranges.append((start, end))
        
        # Sort by start position
        entities.sort(key=lambda x: x['start'])
        
        return entities

pii_detector = PIIDetector()
