import requests
from bs4 import BeautifulSoup


def scrape_property_data(city):

    url = f"https://www.olx.in/items/q-house-{city}"

    headers = {
        "User-Agent": "Mozilla/5.0"
    }

    response = requests.get(url, headers=headers)

    soup = BeautifulSoup(response.text, "html.parser")

    listings = soup.find_all("li")

    data = []

    for item in listings:

        try:

            price_tag = item.find("span")

            if price_tag:

                price = price_tag.text.replace("₹", "").replace(",", "")

                data.append({
                    "area": 1000,
                    "bedrooms": 3,
                    "bathrooms": 2,
                    "price": float(price)
                })

        except:
            continue

    return data