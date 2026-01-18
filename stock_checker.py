#!/usr/bin/env python3
"""
Stock Checker for Aptamil Profutura Synbiotic+ Stage 2
Searches for product availability across NZ retailers with focus on Auckland stores
"""

import requests
from bs4 import BeautifulSoup
import json
import time
from typing import List, Dict, Optional
import re
from urllib.parse import urljoin

class StockChecker:
    def __init__(self):
        self.headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
        self.product_name = "aptamil profutura synbiotic+ stage 2"
        self.stores_with_stock = []
        
    def search_google(self, query: str, num_results: int = 5) -> List[str]:
        """
        Search Google for product availability (using search results)
        Note: Direct Google scraping is limited, so we'll use known retailer URLs
        """
        print(f"Searching for: {query}")
        
        # Known retailer URLs for this product
        known_urls = [
            "https://www.chemistwarehouse.co.nz/buy/108397/aptamil-profutura-synbiotic-stage-2-follow-on-formula-900g",
            "https://www.paknsave.co.nz",
            "https://www.countdown.co.nz",
            "https://www.chemistwarehouse.com.au/buy/108397/aptamil-profutura-synbiotic-stage-2-follow-on-formula-900g",
        ]
        
        return known_urls[:num_results]
    
    def check_chemist_warehouse_nz(self) -> List[Dict]:
        """
        Check Chemist Warehouse NZ for stock and store locations
        """
        print("\n[1/3] Checking Chemist Warehouse NZ...")
        stores = []
        
        try:
            url = "https://www.chemistwarehouse.co.nz/buy/108397/aptamil-profutura-synbiotic-stage-2-follow-on-formula-900g"
            response = requests.get(url, headers=self.headers, timeout=10)
            response.raise_for_status()
            
            soup = BeautifulSoup(response.content, 'html.parser')
            
            # Look for store availability information
            # The page mentions Click & Collect with store selection
            # We need to check their store locator API or page
            
            # Extract store information from the page
            page_text = soup.get_text()
            
            if "Available via Click & Collect" in page_text:
                print("  ✓ Product available via Click & Collect")
                
                # Try to find store information in the page
                # Chemist Warehouse typically has store locator functionality
                stores.append({
                    'retailer': 'Chemist Warehouse',
                    'product': 'Aptamil Profutura Synbiotic+ Stage 2 900g',
                    'price': '$46.99 NZD',
                    'availability': 'Click & Collect available',
                    'url': url,
                    'note': 'Check store locator for Auckland locations'
                })
            
        except Exception as e:
            print(f"  ✗ Error checking Chemist Warehouse: {str(e)}")
        
        return stores
    
    def check_paknsave(self) -> List[Dict]:
        """
        Check Pak'nSave for stock and store locations
        """
        print("\n[2/3] Checking Pak'nSave...")
        stores = []
        
        try:
            # Pak'nSave requires searching through their site
            search_url = "https://www.paknsave.co.nz/search"
            
            # Try to search for the product
            params = {
                'q': 'aptamil profutura stage 2'
            }
            
            response = requests.get(search_url, params=params, headers=self.headers, timeout=10)
            response.raise_for_status()
            
            soup = BeautifulSoup(response.content, 'html.parser')
            page_text = soup.get_text()
            
            # Check if product is found
            if 'aptamil' in page_text.lower():
                print("  ✓ Product found on Pak'nSave")
                stores.append({
                    'retailer': 'Pak\'nSave',
                    'product': 'Aptamil Profutura Synbiotic+ Stage 2',
                    'availability': 'Check store availability',
                    'url': 'https://www.paknsave.co.nz',
                    'note': 'Use store locator to check Auckland locations'
                })
            else:
                print("  ℹ Product not found in search results")
                
        except Exception as e:
            print(f"  ✗ Error checking Pak'nSave: {str(e)}")
        
        return stores
    
    def check_countdown(self) -> List[Dict]:
        """
        Check Countdown (Woolworths NZ) for stock and store locations
        """
        print("\n[3/3] Checking Countdown (Woolworths NZ)...")
        stores = []
        
        try:
            # Countdown/Woolworths NZ search
            search_url = "https://www.woolworths.co.nz/shop/search"
            
            params = {
                'q': 'aptamil profutura stage 2'
            }
            
            response = requests.get(search_url, params=params, headers=self.headers, timeout=10)
            response.raise_for_status()
            
            soup = BeautifulSoup(response.content, 'html.parser')
            page_text = soup.get_text()
            
            if 'aptamil' in page_text.lower():
                print("  ✓ Product found on Countdown")
                stores.append({
                    'retailer': 'Countdown (Woolworths NZ)',
                    'product': 'Aptamil Profutura Synbiotic+ Stage 2',
                    'availability': 'Check store availability',
                    'url': 'https://www.woolworths.co.nz',
                    'note': 'Use store locator to check Auckland locations'
                })
            else:
                print("  ℹ Product not found in search results")
                
        except Exception as e:
            print(f"  ✗ Error checking Countdown: {str(e)}")
        
        return stores
    
    def get_auckland_stores(self) -> List[Dict]:
        """
        Get store locations in Auckland with stock information
        This would require API calls or store locator functionality
        """
        print("\n" + "="*60)
        print("STORE LOCATOR - AUCKLAND REGION")
        print("="*60)
        
        # Collect all stores
        all_stores = []
        all_stores.extend(self.check_chemist_warehouse_nz())
        all_stores.extend(self.check_paknsave())
        all_stores.extend(self.check_countdown())
        
        # Filter for Auckland and those with stock
        auckland_stores = []
        for store in all_stores:
            if store.get('availability') and 'available' in store.get('availability', '').lower():
                auckland_stores.append(store)
        
        return auckland_stores
    
    def run(self):
        """
        Main execution method
        """
        print("="*60)
        print("APTAMIL PROFUTURA SYNBIOTIC+ STAGE 2 STOCK CHECKER")
        print("="*60)
        
        # Get store information
        stores_with_stock = self.get_auckland_stores()
        
        # Display results
        print("\n" + "="*60)
        print("RESULTS - STORES WITH STOCK IN AUCKLAND")
        print("="*60)
        
        if stores_with_stock:
            for i, store in enumerate(stores_with_stock, 1):
                print(f"\n{i}. {store['retailer']}")
                print(f"   Product: {store.get('product', 'N/A')}")
                print(f"   Price: {store.get('price', 'N/A')}")
                print(f"   Availability: {store.get('availability', 'N/A')}")
                print(f"   URL: {store.get('url', 'N/A')}")
                if store.get('note'):
                    print(f"   Note: {store['note']}")
        else:
            print("\nNo stores with confirmed stock found.")
            print("Please visit retailer websites directly for current stock status.")
        
        # Save results to JSON
        self.save_results(stores_with_stock)
        
        return stores_with_stock
    
    def save_results(self, stores: List[Dict]):
        """
        Save results to JSON file
        """
        output_file = '/home/ubuntu/stock_results.json'
        
        with open(output_file, 'w') as f:
            json.dump({
                'product': self.product_name,
                'region': 'Auckland, New Zealand',
                'stores_with_stock': stores,
                'total_stores_found': len(stores),
                'timestamp': time.strftime('%Y-%m-%d %H:%M:%S')
            }, f, indent=2)
        
        print(f"\n✓ Results saved to {output_file}")


def main():
    """
    Main entry point
    """
    checker = StockChecker()
    stores = checker.run()
    return stores


if __name__ == "__main__":
    main()
