from faker import Faker
import random

class FakeDataGenerator:
    def __init__(self):
        self.fake = Faker()
        self.name_counter = 0
        self.fake_names = [
            'John Doe', 'Jane Smith', 'Alex Johnson', 'Chris Lee',
            'Sam Wilson', 'Taylor Brown', 'Morgan Davis', 'Jordan Miller',
            'Casey Anderson', 'Riley Martinez'
        ]
    
    def get_fake_name(self) -> str:
        """Get a fake name"""
        name = self.fake_names[self.name_counter % len(self.fake_names)]
        self.name_counter += 1
        return name
    
    def get_fake_email(self, original: str) -> str:
        """Generate masked email"""
        try:
            parts = original.split('@')
            if len(parts) != 2:
                return '***@***.com'
            
            name = parts[0]
            domain_parts = parts[1].split('.')
            
            if len(name) > 0:
                masked_name = name[0] + '***'
            else:
                masked_name = '***'
            
            if len(domain_parts) >= 2:
                masked_domain = domain_parts[0][0] + '***' + '.' + domain_parts[-1]
            else:
                masked_domain = '***.' + (domain_parts[0] if domain_parts else 'com')
            
            return f"{masked_name}@{masked_domain}"
        except:
            return '***@***.com'
    
    def get_fake_phone(self, original: str) -> str:
        """Generate masked phone number"""
        digits = ''.join(filter(str.isdigit, original))
        if len(digits) >= 4:
            return f"***-***-{digits[-4:]}"
        return "***-***-****"
    
    def get_fake_ssn(self, original: str) -> str:
        """Generate masked SSN"""
        digits = ''.join(filter(str.isdigit, original))
        if len(digits) >= 4:
            return f"***-**-{digits[-4:]}"
        return "***-**-****"
    
    def get_fake_credit_card(self, original: str) -> str:
        """Generate masked credit card"""
        digits = ''.join(filter(str.isdigit, original))
        if len(digits) >= 4:
            return f"****-****-****-{digits[-4:]}"
        return "****-****-****-****"
    
    def get_fake_address(self) -> str:
        """Generate redacted address"""
        return "[ADDRESS REDACTED]"
    
    def get_fake_date(self) -> str:
        """Generate masked date"""
        return "XX/XX/XXXX"
    
    def get_fake_ip(self) -> str:
        """Generate masked IP address"""
        return "XXX.XXX.XXX.XXX"
    
    def get_fake_zip(self) -> str:
        """Generate masked ZIP code"""
        return "XXXXX"

fake_data_generator = FakeDataGenerator()
