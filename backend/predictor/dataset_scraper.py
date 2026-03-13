import pandas as pd
import random


def build_property_dataset():

    cities = [
        "kochi",
        "trivandrum",
        "calicut",
        "bangalore",
        "chennai",
        "hyderabad",
        "mumbai",
        "delhi",
        "pune"
    ]

    city_price_factor = {
        "kochi": 5000,
        "trivandrum": 4800,
        "calicut": 4500,
        "bangalore": 9000,
        "chennai": 8000,
        "hyderabad": 7000,
        "mumbai": 15000,
        "delhi": 12000,
        "pune": 8500
    }

    dataset = []

    for i in range(2000):

        city = random.choice(cities)
        area = random.randint(600, 3000)
        bedrooms = random.randint(1, 5)
        bathrooms = random.randint(1, 4)
        age = random.randint(0, 20)
        parking = random.randint(0, 1)

        base_price = area * city_price_factor[city]

        price = (
            base_price +
            bedrooms * 300000 +
            bathrooms * 200000 -
            age * 50000 +
            parking * 150000 +
            random.randint(-200000, 200000)
        )

        dataset.append({
            "city": city,
            "area": area,
            "bedrooms": bedrooms,
            "bathrooms": bathrooms,
            "age": age,
            "parking": parking,
            "price": price
        })

    df = pd.DataFrame(dataset)

    df.to_csv("property_dataset.csv", index=False)

    print("Dataset created successfully!")


build_property_dataset()