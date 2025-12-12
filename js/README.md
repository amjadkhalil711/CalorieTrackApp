# Yemen Cities & Landmarks Dataset

This directory contains the comprehensive Arabic dataset for Yemeni cities and landmarks used throughout the CalorieTrack application.

## Files

### `data.js`
The main data file containing:
- **yemeniCities**: Array of 18 major Yemeni cities with all metadata
- **Helper Functions**: Utilities for accessing and searching the dataset
- **ES6 Exports**: All data and functions are exported for use in React components

#### Exported Data
```javascript
export const yemeniCities
export const getCityById
export const getCityLandmarks
export const getLandmarkMapsUrl
export const getLandmarksByType
export const searchYemenData
```

#### File Statistics
- **Lines:** 999
- **Size:** 32KB
- **Cities:** 18
- **Landmarks:** 65+
- **Encoding:** UTF-8

### `DATA_SCHEMA.md`
Complete documentation of the dataset structure including:
- Schema definition and field descriptions
- All 18 cities listed with key features
- Helper function documentation with usage examples
- Coordinate system information (WGS 84)
- Google Maps integration guide
- Future maintenance guidelines
- Data validation checklist
- Performance considerations

## Quick Start

### Import the Dataset
```javascript
import { yemeniCities, getCityById } from './js/data.js';
```

### Get a Specific City
```javascript
const sanaa = getCityById('sanaa');
console.log(sanaa.name);        // صنعاء
console.log(sanaa.description); // عاصمة اليمن التاريخية وأكبر مدنها...
```

### Get All Landmarks for a City
```javascript
import { getCityLandmarks } from './js/data.js';

const landmarks = getCityLandmarks('aden');
landmarks.forEach(landmark => {
  console.log(landmark.name);     // الاسم بالعربية
  console.log(landmark.type);     // طبيعي, تاريخي, أو سياحي
});
```

### Filter Landmarks by Type
```javascript
import { getLandmarksByType } from './js/data.js';

const naturalLandmarks = getLandmarksByType('طبيعي');
const historicalLandmarks = getLandmarksByType('تاريخي');
const touristAttractions = getLandmarksByType('سياحي');
```

### Generate Google Maps URLs
```javascript
import { getLandmarkMapsUrl } from './js/data.js';

const landmark = sanaa.landmarks[0];
const mapsUrl = getLandmarkMapsUrl(landmark);
// Result: https://maps.google.com/?q=15.3542,44.2014
```

### Search the Dataset
```javascript
import { searchYemenData } from './js/data.js';

const results = searchYemenData('جامع');
// Returns both cities and landmarks matching the query
results.forEach(result => {
  if (result.type === 'city') {
    console.log('City:', result.data.name);
  } else {
    console.log('Landmark:', result.data.name);
    console.log('City:', result.cityName);
  }
});
```

## Cities Included

| ID | Arabic Name | Type |
|----|------------|------|
| sanaa | صنعاء | Capital |
| aden | عدن | Port City |
| taiz | تعز | Mountain City |
| ibb | إب | Highland Region |
| dhamar | ذمار | Trade Route City |
| hodeidah | الحديدة | Red Sea Port |
| mukalla | المكلا | Coastal City |
| socotra | سقطرى | Island |
| marib | مأرب | Ancient Ruins |
| shabwah | شبوة | Desert Region |
| hadramawt | حضرموت | Valley Region |
| mahra | المهرة | Southeast Coast |
| abyan | أبين | Coastal Region |
| lahj | لحج | Coastal Region |
| dhale | الضالع | Highland Region |
| bayda | البيضاء | Plateau |
| hajjah | حجة | Mountain Region |
| amran | عمران | Mountain Region |

## Landmark Types

| Arabic | English | Description |
|--------|---------|-------------|
| طبيعي | Natural | Natural landmarks (mountains, valleys, beaches, waterfalls) |
| تاريخي | Historical | Historical/archaeological sites and monuments |
| سياحي | Tourist | Tourism destinations and attractions |

## Usage in React Components

### Example: City Detail Component
```javascript
import React from 'react';
import { View, Text, Image, TouchableOpacity, Linking } from 'react-native';
import { getCityById, getLandmarkMapsUrl } from './js/data.js';

function CityDetail({ cityId }) {
  const city = getCityById(cityId);
  
  if (!city) {
    return <Text>City not found</Text>;
  }
  
  return (
    <View>
      <Image 
        source={{ uri: city.heroImage }} 
        style={{ width: '100%', height: 200 }}
      />
      <Text>{city.name}</Text>
      <Text>{city.description}</Text>
      
      <Text>Landmarks:</Text>
      {city.landmarks.map(landmark => (
        <TouchableOpacity 
          key={landmark.id}
          onPress={() => Linking.openURL(getLandmarkMapsUrl(landmark))}
        >
          <Text>{landmark.name} ({landmark.type})</Text>
          <Text>{landmark.description}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

export default CityDetail;
```

### Example: Search Component
```javascript
import React, { useState } from 'react';
import { TextInput, FlatList, Text, TouchableOpacity } from 'react-native';
import { searchYemenData } from './js/data.js';

function SearchResults({ query }) {
  const [results, setResults] = useState([]);
  
  const handleSearch = (text) => {
    if (text.length > 0) {
      const searchResults = searchYemenData(text);
      setResults(searchResults);
    }
  };
  
  return (
    <>
      <TextInput 
        placeholder="ابحث عن المدن والمعالم..."
        onChangeText={handleSearch}
      />
      <FlatList
        data={results}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity>
            <Text>{item.data.name}</Text>
            {item.type === 'landmark' && (
              <Text>{item.cityName}</Text>
            )}
          </TouchableOpacity>
        )}
      />
    </>
  );
}

export default SearchResults;
```

## Data Validation

The dataset has been validated to ensure:
- ✅ All city IDs are unique and in kebab-case format
- ✅ All landmark IDs are unique and in snake_case format
- ✅ All coordinates are within Yemen's geographic bounds
- ✅ All landmark types are one of: 'طبيعي', 'تاريخي', 'سياحي'
- ✅ All text content is in proper Arabic
- ✅ All helper functions work correctly
- ✅ File syntax is valid (Node.js verified)

## Performance

- **Load Time:** Negligible (cached after first load)
- **File Size:** 32KB (small enough to embed in app)
- **Search Performance:** O(n) where n = total landmarks
- **Memory Usage:** ~100KB when fully loaded

## Maintenance

When adding new cities or landmarks:

1. **Follow ID Conventions:**
   - Cities: kebab-case (e.g., 'new-city')
   - Landmarks: snake_case (e.g., 'new_city_landmark')

2. **Use Precise Coordinates:**
   - Verify with multiple map sources
   - Use WGS 84 (EPSG:4326) system
   - Ensure coordinates fall within Yemen bounds

3. **Write Arabic Content:**
   - All names and descriptions must be in Arabic
   - Keep descriptions concise (1-2 sentences)
   - Spell-check and review for accuracy

4. **Choose Correct Landmark Type:**
   - Only use: 'طبيعي', 'تاريخي', or 'سياحي'
   - Type should reflect primary characteristic

5. **Test After Changes:**
   ```bash
   node -c js/data.js  # Syntax check
   node -e "require('./js/data.js')"  # Import test
   ```

6. **Update Documentation:**
   - Update city count in DATA_SCHEMA.md
   - Update landmark statistics
   - Document any schema changes

## Related Files

- `App.js` - Main application component (CalorieTrack)
- `.gitignore` - Git ignore rules (js/ is tracked)
- `package.json` - Project dependencies
- `babel.config.js` - Babel configuration

## Support

For questions or issues regarding the dataset:
1. Check `DATA_SCHEMA.md` for detailed documentation
2. Review usage examples in this README
3. Test with the helper functions provided
4. Verify coordinate accuracy with external map services

## License

This dataset is part of the CalorieTrack application and is for use within the application only.
