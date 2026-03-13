import requests
import random


def fetch_property_data(city):

    url = "https://realty-mole-property-api.p.rapidapi.com/saleListings"

    querystring = {
        "city": city,
        "state": "CA",
        "limit": "200"
    }

    headers = {
        "X-RapidAPI-Key": "YOUR_API_KEY",
        "X-RapidAPI-Host": "realty-mole-property-api.p.rapidapi.com"
    }

    response = requests.get(url, headers=headers, params=querystring)

    data = []

    # If API works
    if response.status_code == 200:

        properties = response.json()

        if isinstance(properties, list):

            for property in properties:

                if (
                    property.get("livingArea")
                    and property.get("bedrooms")
                    and property.get("bathrooms")
                    and property.get("price")
                ):

                    data.append({
                        "area": property["livingArea"],
                        "bedrooms": property["bedrooms"],
                        "bathrooms": property["bathrooms"],
                        "price": property["price"]
                    })

    # Fallback dummy data if API fails
    if len(data) == 0:

        for i in range(200):

            area = random.randint(600, 3000)
            bedrooms = random.randint(1, 5)
            bathrooms = random.randint(1, 4)

            price = (
                area * 5000 +
                bedrooms * 300000 +
                bathrooms * 200000 +
                random.randint(-200000, 200000)
            )

            data.append({
                "area": area,
                "bedrooms": bedrooms,
                "bathrooms": bathrooms,
                "price": price
            })

    return data