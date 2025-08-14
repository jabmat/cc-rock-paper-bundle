module.exports = {
	mode: 'development',
	entry: './code/main.js',
	module: {
		rules: [
			{
				test: /\.css$/i,
				use: ['style-loader', 'css-loader'],
			},
			{
				test: /\.png$/i,
				type: 'assets/resource',
			},
			{
				test: /\.txt$/i,
				type: 'assets/source',
			},
			{
				test: /\.ttf$/i,
				type: 'assets/resource',
			},
		],
	},
};
