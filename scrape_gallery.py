#!/usr/bin/env python3
"""
Script to scrape gallery images from http://www.lpgoto.com/m.asp
and save them to a local folder.
"""

import os
import requests
from bs4 import BeautifulSoup
from urllib.parse import urljoin, urlparse
import time

# Configuration
BASE_URL = "http://www.lpgoto.com"
GALLERY_URL = f"{BASE_URL}/m.asp"
OUTPUT_FOLDER = "scraped_images"

def create_output_folder():
    """Create output folder if it doesn't exist."""
    if not os.path.exists(OUTPUT_FOLDER):
        os.makedirs(OUTPUT_FOLDER)
        print(f"Created folder: {OUTPUT_FOLDER}")
    else:
        print(f"Using existing folder: {OUTPUT_FOLDER}")

def get_page_content(url):
    """Fetch the HTML content of the page."""
    try:
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
        response = requests.get(url, headers=headers, timeout=30)
        response.raise_for_status()
        # Handle encoding issues
        response.encoding = response.apparent_encoding
        return response.text
    except requests.RequestException as e:
        print(f"Error fetching page: {e}")
        return None

def extract_image_urls(html_content):
    """Extract all image URLs from the gallery page."""
    soup = BeautifulSoup(html_content, 'html.parser')
    image_urls = []
    
    # Find all anchor tags with class "highslide" that contain image links
    highslide_links = soup.find_all('a', class_='highslide', href=True)
    
    for link in highslide_links:
        href = link.get('href')
        if href and (href.endswith('.jpg') or href.endswith('.jpeg') or href.endswith('.png')):
            # Construct full URL
            full_url = urljoin(BASE_URL, href)
            if full_url not in image_urls:
                image_urls.append(full_url)
    
    # Also check for direct image tags in the gallery
    gallery_div = soup.find('div', class_='highslide-gallery')
    if gallery_div:
        img_tags = gallery_div.find_all('img', src=True)
        for img in img_tags:
            src = img.get('src')
            # Skip mini thumbnails, get full-size images from parent anchor
            parent = img.find_parent('a', href=True)
            if parent:
                href = parent.get('href')
                if href and (href.endswith('.jpg') or href.endswith('.jpeg') or href.endswith('.png')):
                    full_url = urljoin(BASE_URL, href)
                    if full_url not in image_urls:
                        image_urls.append(full_url)
    
    return image_urls

def download_image(url, output_folder):
    """Download a single image and save it to the output folder."""
    try:
        # Get filename from URL
        parsed_url = urlparse(url)
        filename = os.path.basename(parsed_url.path)
        
        # If no filename, generate one
        if not filename or '.' not in filename:
            filename = f"image_{hash(url)}.jpg"
        
        filepath = os.path.join(output_folder, filename)
        
        # Skip if file already exists
        if os.path.exists(filepath):
            print(f"  Skipping {filename} (already exists)")
            return True
        
        # Download the image
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
        response = requests.get(url, headers=headers, timeout=30, stream=True)
        response.raise_for_status()
        
        # Save the image
        with open(filepath, 'wb') as f:
            for chunk in response.iter_content(chunk_size=8192):
                f.write(chunk)
        
        print(f"  ✓ Downloaded: {filename}")
        return True
        
    except requests.RequestException as e:
        print(f"  ✗ Error downloading {url}: {e}")
        return False
    except Exception as e:
        print(f"  ✗ Unexpected error with {url}: {e}")
        return False

def main():
    """Main function to orchestrate the scraping."""
    print("=" * 60)
    print("Gallery Image Scraper")
    print("=" * 60)
    print(f"Source: {GALLERY_URL}")
    print()
    
    # Create output folder
    create_output_folder()
    print()
    
    # Fetch the gallery page
    print("Fetching gallery page...")
    html_content = get_page_content(GALLERY_URL)
    
    if not html_content:
        print("Failed to fetch the gallery page. Exiting.")
        return
    
    print("✓ Page fetched successfully")
    print()
    
    # Extract image URLs
    print("Extracting image URLs...")
    image_urls = extract_image_urls(html_content)
    
    if not image_urls:
        print("No images found on the page.")
        return
    
    print(f"✓ Found {len(image_urls)} images")
    print()
    
    # Download images
    print("Downloading images...")
    print("-" * 60)
    successful = 0
    failed = 0
    
    for i, url in enumerate(image_urls, 1):
        print(f"[{i}/{len(image_urls)}] {url}")
        if download_image(url, OUTPUT_FOLDER):
            successful += 1
        else:
            failed += 1
        
        # Small delay to be respectful to the server
        time.sleep(0.5)
    
    print("-" * 60)
    print()
    print("=" * 60)
    print("Download Summary:")
    print(f"  Successful: {successful}")
    print(f"  Failed: {failed}")
    print(f"  Total: {len(image_urls)}")
    print(f"  Output folder: {os.path.abspath(OUTPUT_FOLDER)}")
    print("=" * 60)

if __name__ == "__main__":
    main()

