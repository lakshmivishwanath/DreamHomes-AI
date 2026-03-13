import csv
import json
from pathlib import Path

import pandas as pd
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .model import FEATURE_COLUMNS, load_model, train_model


@api_view(['GET'])
def list_properties(request):
    dataset_path = Path(__file__).resolve().parent.parent / 'property_dataset.csv'
    properties = []

    if dataset_path.exists():
        with dataset_path.open(newline='', encoding='utf-8') as dataset_file:
            reader = csv.DictReader(dataset_file)
            for row in reader:
                properties.append({
                    'city': row.get('city', ''),
                    'bedrooms': int(row.get('bedrooms', 0)),
                    'bathrooms': int(row.get('bathrooms', 0)),
                    'area': int(row.get('area', 0)),
                    'age': int(row.get('age', 0)),
                    'parking': int(row.get('parking', 0)),
                    'price': float(row.get('price', 0)),
                })

    return Response(properties)


@csrf_exempt
def predict_price(request):
    if request.method != 'POST':
        return JsonResponse({'error': 'POST request required'}, status=405)

    try:
        payload = json.loads(request.body.decode('utf-8') or '{}')
    except json.JSONDecodeError:
        return JsonResponse({'error': 'Invalid JSON body'}, status=400)

    required_fields = ['city', 'area', 'bedrooms', 'bathrooms', 'age', 'parking']
    missing = [field for field in required_fields if payload.get(field) in (None, '')]
    if missing:
        return JsonResponse(
            {'error': f"Missing required fields: {', '.join(missing)}"},
            status=400,
        )

    try:
        row = {
            'city': str(payload.get('city')).strip().lower(),
            'area': float(payload.get('area')),
            'bedrooms': int(payload.get('bedrooms')),
            'bathrooms': int(payload.get('bathrooms')),
            'age': int(payload.get('age')),
            'parking': int(payload.get('parking')),
        }
    except (TypeError, ValueError):
        return JsonResponse(
            {'error': 'Invalid data types. area, bedrooms, bathrooms, age, and parking must be numeric.'},
            status=400,
        )

    if row['area'] <= 0 or row['bedrooms'] <= 0 or row['bathrooms'] <= 0 or row['age'] < 0 or row['parking'] < 0:
        return JsonResponse(
            {'error': 'area, bedrooms, and bathrooms must be greater than 0; age and parking cannot be negative.'},
            status=400,
        )

    model = load_model()
    if model is None:
        model, _ = train_model()

    input_frame = pd.DataFrame([row], columns=FEATURE_COLUMNS)
    predicted_price = float(model.predict(input_frame)[0])

    return JsonResponse({'predicted_price': predicted_price}, status=200)
