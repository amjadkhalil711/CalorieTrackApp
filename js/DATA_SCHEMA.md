# Yemeni Cities & Landmarks Dataset Schema

## Overview
This document describes the structure and organization of the Yemeni cities and landmarks dataset located in `js/data.js`. The dataset contains comprehensive information about major Yemeni cities with their landmarks, enabling rich UI experiences and location-based features.

## Data Structure

### Root Export: `yemeniCities`
An array of city objects, each representing a major Yemeni city.

### City Object Schema

```javascript
{
  id: string,                    // Unique identifier (kebab-case, e.g., 'sanaa')
  name: string,                  // City name in Arabic
  description: string,           // Short description of the city (Arabic)
  coordinates: {
    lat: number,                 // City center latitude
    lng: number                  // City center longitude
  },
  heroImage: string,             // URL to hero/banner image
  landmarks: Landmark[]          // Array of landmarks in this city
}
```

### Landmark Object Schema

```javascript
{
  id: string,                    // Unique landmark identifier (snake_case, e.g., 'sanaa_great_mosque')
  name: string,                  // Landmark name in Arabic
  description: string,           // Detailed description (Arabic)
  type: string,                  // One of: 'طبيعي' (Natural), 'تاريخي' (Historical), 'سياحي' (Tourist)
  coordinates: {
    lat: number,                 // Precise latitude for Google Maps
    lng: number                  // Precise longitude for Google Maps
  }
}
```

## Landmark Types

| Arabic | English | Description |
|--------|---------|-------------|
| طبيعي | Natural | Natural landmarks (mountains, valleys, beaches, etc.) |
| تاريخي | Historical | Historical/archaeological sites and monuments |
| سياحي | Tourist | Tourism destinations and attractions |

## Cities Included

The dataset includes **18 major Yemeni cities** and **65+ landmarks**:

1. **صنعاء (Sanaa)** - Capital city with historical mosques and heritage sites
2. **عدن (Aden)** - Strategic port with geological wonders
3. **تعز (Taiz)** - Mountainous city with traditional markets
4. **إب (Ibb)** - Green highlands region
5. **ذمار (Dhamar)** - Historic trade route city
6. **الحديدة (Hodeidah)** - Red Sea port
7. **المكلا (Mukalla)** - Indian Ocean coastal city
8. **سقطرى (Socotra)** - Island with unique endemic species
9. **مأرب (Marib)** - Ancient Sabaean ruins
10. **شبوة (Shabwah)** - Desert archaeological sites
11. **حضرموت (Hadramawt)** - Valley region with historic cities
12. **المهرة (Mahra)** - Southeast coastal region
13. **أبين (Abyan)** - Coastal agricultural area
14. **لحج (Lahj)** - Historic coastal region
15. **الضالع (Dhale)** - Mountainous qat farming region
16. **البيضاء (Bayda)** - Highland plateau
17. **حجة (Hajjah)** - Northern mountainous region
18. **عمران (Amran)** - Home of Yemen's highest mountain

## Helper Functions

The `data.js` file exports several utility functions:

### `getCityById(cityId: string): City | null`
Retrieves a city object by its ID.

**Usage:**
```javascript
const city = getCityById('sanaa');
```

### `getCityLandmarks(cityId: string): Landmark[]`
Gets all landmarks for a specific city.

**Usage:**
```javascript
const landmarks = getCityLandmarks('aden');
```

### `getLandmarkMapsUrl(landmark: Landmark): string`
Generates a Google Maps deep link URL for a landmark.

**Usage:**
```javascript
const landmark = city.landmarks[0];
const mapsUrl = getLandmarkMapsUrl(landmark);
// Opens: https://maps.google.com/?q=15.3542,44.2014
```

### `getLandmarksByType(type: string): Landmark[]`
Retrieves all landmarks of a specific type across all cities.

**Usage:**
```javascript
const naturalLandmarks = getLandmarksByType('طبيعي');
const historicalLandmarks = getLandmarksByType('تاريخي');
const touristAttraction = getLandmarksByType('سياحي');
```

### `searchYemenData(query: string): SearchResult[]`
Searches cities and landmarks by name or description.

**Returns:**
```javascript
[
  {
    type: 'city',
    data: City
  },
  {
    type: 'landmark',
    data: Landmark,
    cityId: string,
    cityName: string
  }
]
```

**Usage:**
```javascript
const results = searchYemenData('الجامع');
```

## Coordinate System

All coordinates use the **WGS 84 (EPSG:4326)** coordinate system:
- **Latitude (lat):** -90 to 90 (South to North)
- **Longitude (lng):** -180 to 180 (West to East)

### Yemen Coordinate Bounds
- North: ~18.5°
- South: ~12.0°
- East: ~53.9°
- West: ~42.0°

## Image URLs

Hero images for cities are sourced from Unsplash CDN. They can be replaced with local asset paths:

```javascript
// Using Unsplash CDN
heroImage: 'https://images.unsplash.com/photo-xxx?w=600'

// Using local assets (if needed)
heroImage: require('../assets/cities/sanaa.jpg')
```

## Google Maps Integration

Generate deep links to Google Maps:

```javascript
const landmark = getCityById('sanaa').landmarks[0];
const url = `https://maps.google.com/?q=${landmark.coordinates.lat},${landmark.coordinates.lng}`;
// User can tap/click this link to open in Google Maps app
```

## Future Maintenance Guidelines

When adding new cities or landmarks:

1. **ID Convention:** Use kebab-case for cities, snake_case for landmarks
2. **Arabic Names:** All names and descriptions should be in Arabic
3. **Coordinates:** Use precise coordinates, verify with multiple sources
4. **Descriptions:** Keep descriptions concise (1-2 sentences)
5. **Landmark Types:** Use exactly: 'طبيعي', 'تاريخي', or 'سياحي'
6. **Images:** Use high-quality images, preferably from reliable sources
7. **Uniqueness:** Ensure all IDs are unique within the dataset

## Validation Checklist

- [ ] All city IDs are unique and in kebab-case
- [ ] All landmark IDs are unique and in snake_case
- [ ] All coordinates are valid (within Yemen bounds)
- [ ] All landmark types are one of the three allowed values
- [ ] All text is in proper Arabic
- [ ] All descriptions are concise and informative
- [ ] All images are accessible and loading correctly
- [ ] Helper functions work as expected

## Data Statistics

- **Total Cities:** 18
- **Total Landmarks:** 65+
- **Natural Landmarks:** ~20
- **Historical Landmarks:** ~30
- **Tourist Attractions:** ~15

## Performance Considerations

- File size: ~50KB
- Load time: Negligible (cached after first load)
- Search performance: O(n) where n is total number of landmarks
- Suitable for real-time search with minimal debouncing

## UTF-8 Encoding

The file is encoded in UTF-8 to properly support Arabic characters. Ensure your project's `.babelrc` and `webpack.config` support UTF-8:

```json
{
  "presets": ["@react-native-community/cli/babel-preset"]
}
```

## Example Usage in React Components

```javascript
import { 
  yemeniCities, 
  getCityById, 
  getLandmarkMapsUrl,
  searchYemenData 
} from './js/data.js';

function CityDetail({ cityId }) {
  const city = getCityById(cityId);
  
  if (!city) return <Text>City not found</Text>;
  
  return (
    <View>
      <Text>{city.name}</Text>
      <Text>{city.description}</Text>
      
      {city.landmarks.map(landmark => (
        <TouchableOpacity 
          key={landmark.id}
          onPress={() => Linking.openURL(getLandmarkMapsUrl(landmark))}
        >
          <Text>{landmark.name}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
```

## License & Attribution

This dataset is part of the CalorieTrack application and may be freely used within the application. All city and landmark information is based on publicly available geographic and historical data.
