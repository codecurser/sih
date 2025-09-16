import requests

url = 'http://localhost:8000/predict'
payload = {
  'farmer_id':'f123','soil_ph':6.2,'moisture':22.5,'temperature_c':28.1,
  'rainfall_mm':120,'region':'north','season':'kharif'
}
print('POST', url)
print(requests.post(url, json=payload, timeout=10).json())
