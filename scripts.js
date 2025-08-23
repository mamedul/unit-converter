var units = { length: { name: 'Length', base: 'meter', data: { meter: { name: 'Meter (m)', to_base: 1 }, kilometer: { name: 'Kilometer (km)', to_base: 1000 }, centimeter: { name: 'Centimeter (cm)', to_base: 0.01 }, millimeter: { name: 'Millimeter (mm)', to_base: 0.001 }, mile: { name: 'Mile (mi)', to_base: 1609.34 }, yard: { name: 'Yard (yd)', to_base: 0.9144 }, foot: { name: 'Foot (ft)', to_base: 0.3048 }, inch: { name: 'Inch (in)', to_base: 0.0254 }, nautical_mile: { name: 'Nautical Mile (nm)', to_base: 1852 } } }, mass: { name: 'Mass/Weight', base: 'kilogram', data: { kilogram: { name: 'Kilogram (kg)', to_base: 1 }, gram: { name: 'Gram (g)', to_base: 0.001 }, milligram: { name: 'Milligram (mg)', to_base: 1e-6 }, ton_metric: { name: 'Tonne (t)', to_base: 1000 }, pound: { name: 'Pound (lb)', to_base: 0.453592 }, ounce: { name: 'Ounce (oz)', to_base: 0.0283495 } } }, volume: { name: 'Volume', base: 'liter', data: { liter: { name: 'Liter (L)', to_base: 1 }, milliliter: { name: 'Milliliter (mL)', to_base: 0.001 }, gallon_us: { name: 'Gallon (US)', to_base: 3.78541 }, quart_us: { name: 'Quart (US)', to_base: 0.946353 }, pint_us: { name: 'Pint (US)', to_base: 0.473176 }, cup_us: { name: 'Cup (US)', to_base: 0.24 }, cubic_meter: { name: 'Cubic Meter (m³)', to_base: 1000 } } }, temperature: { name: 'Temperature', base: 'celsius', data: { celsius: { name: 'Celsius (°C)' }, fahrenheit: { name: 'Fahrenheit (°F)' }, kelvin: { name: 'Kelvin (K)' } } }, area: { name: 'Area', base: 'square_meter', data: { square_meter: { name: 'Square Meter (m²)', to_base: 1 }, square_kilometer: { name: 'Square Kilometer (km²)', to_base: 1e6 }, square_mile: { name: 'Square Mile (mi²)', to_base: 2.59e6 }, hectare: { name: 'Hectare (ha)', to_base: 10000 }, acre: { name: 'Acre (ac)', to_base: 4046.86 } } }, speed: { name: 'Speed', base: 'm_per_s', data: { m_per_s: { name: 'Meters/second (m/s)', to_base: 1 }, km_per_h: { name: 'Kilometers/hour (km/h)', to_base: 0.277778 }, mph: { name: 'Miles/hour (mph)', to_base: 0.44704 }, knot: { name: 'Knot (kn)', to_base: 0.514444 } } }, time: { name: 'Time', base: 'second', data: { second: { name: 'Second (s)', to_base: 1 }, minute: { name: 'Minute (min)', to_base: 60 }, hour: { name: 'Hour (h)', to_base: 3600 }, day: { name: 'Day', to_base: 86400 }, week: { name: 'Week', to_base: 604800 }, month: { name: 'Month', to_base: 2.628e6 }, year: { name: 'Year', to_base: 3.154e7 } } }, data_storage: { name: 'Data Storage', base: 'byte', data: { byte: { name: 'Byte (B)', to_base: 1 }, kilobyte: { name: 'Kilobyte (KB)', to_base: 1000 }, megabyte: { name: 'Megabyte (MB)', to_base: 1e6 }, gigabyte: { name: 'Gigabyte (GB)', to_base: 1e9 }, terabyte: { name: 'Terabyte (TB)', to_base: 1e12 }, kibibyte: { name: 'Kibibyte (KiB)', to_base: 1024 }, mebibyte: { name: 'Mebibyte (MiB)', to_base: Math.pow(1024, 2) }, gibibyte: { name: 'Gibibyte (GiB)', to_base: Math.pow(1024, 3) }, tebibyte: { name: 'Tebibyte (TiB)', to_base: Math.pow(1024, 4) } } }, currency: { name: 'Currency', base: 'USD', data: {} } };
        function convert(value, fromUnit, toUnit, categoryKey) { if (categoryKey === 'temperature') { return convertTemperature(value, fromUnit, toUnit); } var category = units[categoryKey]; var fromFactor = category.data[fromUnit].to_base; var toFactor = category.data[toUnit].to_base; var baseValue = value * fromFactor; return baseValue / toFactor; }
        function convertTemperature(value, from, to) { if (from === to) return value; var celsius; switch (from) { case 'celsius': celsius = value; break; case 'fahrenheit': celsius = (value - 32) * 5 / 9; break; case 'kelvin': celsius = value - 273.15; break; } switch (to) { case 'celsius': return celsius; case 'fahrenheit': return (celsius * 9 / 5) + 32; case 'kelvin': return celsius + 273.15; } }        
        
        function isPWA() {
            const isStandaloneIOS = window.navigator.standalone === true; // iOS
            const isStandalone = window.matchMedia('(display-mode: standalone)').matches; // others
            return isStandalone || isStandaloneIOS;
        }

        function delay(ms) {
            return new Promise((resolve) => setTimeout(resolve, ms));
        }

        var notifierContainer = null;
        function showNotifier(message, type, duration) {
            if (!notifierContainer) {
                notifierContainer = document.createElement('div');
                notifierContainer.className = 'notifier-container';
                document.body.appendChild(notifierContainer);
            }

            // SVG Icons for success and error states
            var icons = {
                success: '<svg class="notifier-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>',
                error: '<svg class="notifier-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>'
            };

            var notifier = document.createElement('div');
            var notifierType = (type === 'success' || type === 'error') ? type : 'success';
            
            notifier.className = 'notifier ' + notifierType;
            notifier.innerHTML = icons[notifierType] + '<span>' + message + '</span>';

            notifierContainer.appendChild(notifier);

            // Trigger the show animation
            setTimeout(function() {
                notifier.classList.add('show');
            }, 10); // Small delay to allow CSS transition

            // Set timeout to hide and remove the notifier
            var hideTimeout = duration || 3000;
            setTimeout(function() {
                notifier.classList.remove('show');
                notifier.classList.add('hide');
                
                // Remove the element from DOM after transition ends
                setTimeout(function() {
                    if (notifier.parentNode) {
                        notifier.parentNode.removeChild(notifier);
                    }
                }, 500); // Should match CSS transition duration
            }, hideTimeout);
        }
        
        document.addEventListener('DOMContentLoaded', function() {
            var docElement = document.documentElement;
            var fromValueInput = document.getElementById('from-value');
            var toValueInput = document.getElementById('to-value');
            var categoryEl = document.getElementById('category-select');
            var fromUnitEl = document.getElementById('from-unit');
            var toUnitEl = document.getElementById('to-unit');
            var categoryChoice, fromUnitChoice, toUnitChoice;

            function applyTheme(isDark) { docElement.classList.toggle('dark', isDark); document.getElementById('sun-icon').style.display = isDark ? 'none' : 'block'; document.getElementById('moon-icon').style.display = isDark ? 'block' : 'none'; }
            applyTheme(localStorage.getItem('darkMode') === 'true');
            document.getElementById('dark-mode-toggle').addEventListener('click', function() { var isDark = !docElement.classList.contains('dark'); localStorage.setItem('darkMode', isDark); applyTheme(isDark); });

            function formatResult(value) { var abs = Math.abs(value); return abs < 1e-6 && abs > 0 ? value.toExponential(4) : parseFloat(value.toFixed(6)); }
            
            function performConversion() {
                var categoryKey = categoryChoice ? categoryChoice.getValue(true) : categoryEl.value;
                var fromUnit = fromUnitChoice ? fromUnitChoice.getValue(true) : fromUnitEl.value;
                var toUnit = toUnitChoice ? toUnitChoice.getValue(true) : toUnitEl.value;
                var fromVal = parseFloat(fromValueInput.value);
                if (isNaN(fromVal) || !fromUnit || !toUnit) { toValueInput.value = ''; return; }
                toValueInput.value = formatResult(convert(fromVal, fromUnit, toUnit, categoryKey));
            }

            function fetchCurrencyRates() {
                return new Promise(function(resolve) {
                    var CACHE_KEY = 'currency_cache';
                    var CACHE_DURATION = 3600000;
                    var cachedData = JSON.parse(localStorage.getItem(CACHE_KEY));
                    if (cachedData && (Date.now() - cachedData.timestamp < CACHE_DURATION)) { units.currency.data = cachedData.data; resolve(); return; }
                    fetch('https://api.exchangerate-api.com/v4/latest/USD').then(function(response) { if (!response.ok) { throw new Error('Network response failed.'); } return response.json(); }).then(function(data) {
                        var currencyData = {};
                        Object.keys(data.rates).forEach(function(code) { currencyData[code] = { name: code, to_base: 1 / data.rates[code] }; });
                        currencyData['USD'] = { name: 'USD', to_base: 1 };
                        units.currency.data = currencyData;
                        units.currency.base = data.base;
                        localStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), data: currencyData }));
                        resolve();
                    }).catch(function(error) {
                        console.error('Failed to fetch currency rates:', error);
                        //Swal.fire({ icon: 'error', title: 'Oops...', text: 'Could not fetch latest currency rates.', background: docElement.classList.contains('dark') ? '#1e293b' : '#fff', color: docElement.classList.contains('dark') ? '#e2e8f0' : '#1e293b' });
                        showNotifier('Copied to clipboard!', 'success', 1500);
                        resolve(); // Resolve anyway to not block the UI
                    });
                });
            }

            function updateUnitChoices(categoryKey) {
                var onDataReady = function() {
                    var unitData = units[categoryKey].data;
                    var choices = Object.keys(unitData).map(function(key) { return { value: key, label: unitData[key].name }; });
                    var firstUnit = Object.keys(unitData)[0];
                    var secondUnit = Object.keys(unitData)[1] || firstUnit;
                    
                    if (fromUnitChoice) {
                        fromUnitChoice.clearStore(); toUnitChoice.clearStore();
                        fromUnitChoice.setChoices(choices, 'value', 'label', true);
                        toUnitChoice.setChoices(choices, 'value', 'label', true);
                        fromUnitChoice.setChoiceByValue(firstUnit);
                        toUnitChoice.setChoiceByValue(secondUnit);
                    } else {
                        fromUnitEl.innerHTML = ''; toUnitEl.innerHTML = '';
                        choices.forEach(function(choice) {
                            var fromOption = new Option(choice.label, choice.value);
                            var toOption = new Option(choice.label, choice.value);
                            fromUnitEl.add(fromOption); toUnitEl.add(toOption);
                        });
                        fromUnitEl.value = firstUnit; toUnitEl.value = secondUnit;
                    }
                    performConversion();
                };
                if (categoryKey === 'currency' && Object.keys(units.currency.data).length === 0) { fetchCurrencyRates().then(onDataReady); } else { onDataReady(); }
            }

            function initialize() {
                if (typeof Choices !== 'undefined') {
                    var choiceConfig = { searchEnabled: true, itemSelectText: '', classNames: { containerOuter: 'choices' } };
                    fromUnitChoice = new Choices(fromUnitEl, choiceConfig);
                    toUnitChoice = new Choices(toUnitEl, choiceConfig);
                    categoryChoice = new Choices(categoryEl, { searchEnabled: false, itemSelectText: '', classNames: { containerOuter: 'choices' } });
                }

                var categoryChoices = Object.keys(units).map(function(key) { return { value: key, label: units[key].name }; });
                if (categoryChoice) {
                    categoryChoice.setChoices(categoryChoices, 'value', 'label', false);
                } else {
                    categoryEl.innerHTML = '';
                    categoryChoices.forEach(function(choice) { categoryEl.add(new Option(choice.label, choice.value)); });
                }
                
                categoryEl.addEventListener('change', function() { updateUnitChoices(categoryChoice ? categoryChoice.getValue(true) : categoryEl.value); });
                fromValueInput.addEventListener('input', performConversion);
                fromUnitEl.addEventListener('change', performConversion);
                toUnitEl.addEventListener('change', performConversion);
                document.getElementById('swap-btn').addEventListener('click', function() {
                    var fromVal, toVal;
                    if (fromUnitChoice) { fromVal = fromUnitChoice.getValue(true); toVal = toUnitChoice.getValue(true); fromUnitChoice.setChoiceByValue(toVal); toUnitChoice.setChoiceByValue(fromVal); } 
                    else { fromVal = fromUnitEl.value; toVal = toUnitEl.value; fromUnitEl.value = toVal; toUnitEl.value = fromVal; }
                    performConversion();
                });
                document.getElementById('copy-btn').addEventListener('click', function() {
                    navigator.clipboard.writeText(toValueInput.value)
                    .then(function() {
                        // Swal.fire({toast: true, position: 'top-end', icon: 'success', title: 'Copied!', showConfirmButton: false, timer: 1500, background: docElement.classList.contains('dark') ? '#1e293b' : '#fff', color: docElement.classList.contains('dark') ? '#e2e8f0' : '#1e293b' });
                        showNotifier('Copied to clipboard!', 'success', 1500);
                }); });

                updateUnitChoices(categoryChoice ? categoryChoice.getValue(true) : categoryEl.value);
            }
            initialize();
        });

// --- PWA Service Worker Registration ---
if ('serviceWorker'in navigator) {
    	window.addEventListener('load', function(){
			navigator.serviceWorker.register('./sw.js', { scope: './' })
				.then(async function(reg){
                    console.log('ServiceWorker registration successful.', reg);
                    const waitUntil = function (){
                        return new Promise(function(resolve){
                            var timer = setInterval(function(){
                                if(navigator.serviceWorker.controller || reg.active){
                                    clearInterval(timer);
                                    resolve();
                                }
                            },1000);
                        });
                    };
                    await waitUntil();
                    
                    navigator.serviceWorker.addEventListener('message', function(event){ console.log(event);
                        if (event.data && event.data.type === 'UPDATE_AVAILABLE' && event.data.version) {
                            showNotifier('Update available. New version: '+event.data.version, 'success', 1500);
                        }
                        if (event.data && event.data.type === 'FORCE_RELOAD') {
                            if(isPWA()){
                                showNotifier('Please exit the app & then re-open to update', 'success', 6000);
                            }else{
                                showNotifier('Please reload/refresh the tab to update', 'success', 6000);
                            }
                        }
                    });
                    
                    (navigator.serviceWorker.controller || reg.active).postMessage({
                        type: 'CHECK_VERSION'
                    });
                    if (navigator.storage && navigator.storage.persist) {
                        navigator.storage.persist().then(function(granted){
                            if (granted) {
                                console.log("Storage will not be cleared except by user action");
                            } else {
                                console.log("Storage may be cleared by the browser under pressure");
                            }
                        });
                    }
				})
				.catch(function(err){
					console.log('ServiceWorker registration failed: ', err)
				});
    });
}
