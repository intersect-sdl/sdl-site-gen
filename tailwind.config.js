/** @type {import('tailwindcss').Config} */
module.exports = {
	theme: {
		theme: {
			container: {
				padding: {
					DEFAULT: '0rem'
				}
			}
		},
		extend: {
			typography: {
				lg: {
					css: {
						p: {
							color: '#333',
							fontSize: 'rem(32)',
							lineHeight: 'calc(16 * 1.618)'
						}
					}
				},
				colors: {
					// Primary branding
					primary: {
						DEFAULT: '#00662C', // ORNL Green
						dark: '#00454D', // Hale Navy
						light: '#DBDCDB' // Graphite
					},

					// Neutral
					neutral: {
						light: '#FFFFFF', // Polar
						DEFAULT: '#DBDCDB', // Graphite
						dark: '#373A36' // Dark Matter
					},

					// Accent & Status
					accent: {
						orange: '#FF9E1B', // Forge
						red: '#FE5000', // Spark
						magenta: '#B50094', // Plasma
						purple: '#4E008E' // Pulsar
					},

					status: {
						info: '#006BA6', // Infinity
						success: '#7DA800', // Energy
						warning: '#FF9E1B', // Forge
						danger: '#B50094' // Plasma
					},

					// Extra tones
					extra: {
						mist: '#8BFEFB',
						biome: '#00838F',
						aqua: '#00BDB5',
						hydro: '#005776'
					}
				}
			}
		}
	}
};