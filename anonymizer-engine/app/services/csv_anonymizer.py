import pandas as pd
import io
from app.services.text_anonymizer import text_anonymizer
from typing import Dict, Any

class CSVAnonymizer:
    def __init__(self):
        self.text_anonymizer = text_anonymizer
    
    def anonymize(self, csv_content: str) -> Dict[str, Any]:
        """Anonymize CSV content"""
        try:
            df = pd.read_csv(io.StringIO(csv_content))
            
            all_entities = []
            
            for col in df.columns:
                for idx, value in df[col].items():
                    if pd.isna(value):
                        continue
                    
                    str_value = str(value)
                    
                    result = self.text_anonymizer.anonymize(str_value)
                    
                    if result['anonymized_text'] != str_value:
                        df.at[idx, col] = result['anonymized_text']
                    
                    all_entities.extend(result['entities'])
            
            unique_entities = []
            seen = set()
            for entity in all_entities:
                key = f"{entity['type']}:{entity['original']}"
                if key not in seen:
                    seen.add(key)
                    unique_entities.append(entity)
            
            output = io.StringIO()
            df.to_csv(output, index=False)
            anonymized_csv = output.getvalue()
            
            return {
                'anonymized_csv': anonymized_csv,
                'entities': unique_entities,
                'total_count': len(unique_entities)
            }
            
        except Exception as e:
            raise ValueError(f"Error processing CSV: {str(e)}")

csv_anonymizer = CSVAnonymizer()
