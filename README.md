# Competitive Intelligence Dashboard

A professional business intelligence dashboard that tracks competitor stock performance for major technology companies. Designed for deployment on Vercel with serverless API architecture.

## Features

- **Real-time Stock Tracking**: Monitor stock prices for Apple, Microsoft, Google, Meta, and Amazon
- **Professional UI**: High-contrast, accessible design suitable for business presentations
- **Data Export**: Export stock data to CSV for reports and presentations
- **Responsive Design**: Works seamlessly on mobile and desktop devices
- **Secure API**: Serverless function keeps API credentials safe
- **Error Handling**: Robust error handling with user-friendly messages
- **Loading States**: Professional loading animations and status indicators

## Technology Stack

- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Backend**: Vercel Serverless Functions (Node.js)
- **API**: API Ninjas Stock Price API
- **Deployment**: Vercel

## Project Structure

```
mgis-intel-dash/
├── api/
│   └── stocks.js          # Serverless function for API calls
├── index.html             # Dashboard frontend
├── vercel.json            # Vercel deployment configuration
├── .env.example           # Environment variable template
└── README.md              # Project documentation
```

## Setup Instructions

### Prerequisites

1. A [Vercel account](https://vercel.com/signup)
2. An API key from [API Ninjas](https://api-ninjas.com/)

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mgis-intel-dash
   ```

2. **Get your API key**
   - Sign up at [https://api-ninjas.com/](https://api-ninjas.com/)
   - Navigate to your account dashboard
   - Copy your API key

3. **Set up environment variables**
   - Create a `.env` file in the project root
   - Add your API key:
     ```
     API_KEY=your_api_key_here
     ```

4. **Install Vercel CLI** (if not already installed)
   ```bash
   npm install -g vercel
   ```

5. **Run locally**
   ```bash
   vercel dev
   ```

6. **Open your browser**
   - Navigate to `http://localhost:3000`

### Deployment to Vercel

1. **Deploy using Vercel CLI**
   ```bash
   vercel
   ```

2. **Set environment variables in Vercel**
   - Go to your project settings on Vercel dashboard
   - Navigate to "Environment Variables"
   - Add `API_KEY` with your API Ninjas key

3. **Deploy to production**
   ```bash
   vercel --prod
   ```

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/mgis-intel-dash)

**Note**: Remember to add your `API_KEY` environment variable after deployment!

## API Endpoints

### GET /api/stocks

Fetches current stock prices for tracked companies.

**Response Format:**
```json
{
  "success": true,
  "timestamp": "2025-11-10T12:00:00.000Z",
  "data": [
    {
      "ticker": "AAPL",
      "companyName": "Apple Inc.",
      "price": 150.25,
      "timestamp": "2025-11-10T12:00:00.000Z"
    }
  ]
}
```

## Dashboard Features

### Main Display
- Company names and ticker symbols
- Current stock prices (formatted with $ and 2 decimal places)
- Highest price highlighted in green
- Lowest price highlighted in red
- Last update timestamp

### Controls
- **Refresh Data**: Fetches latest stock prices
- **Export to CSV**: Downloads data in CSV format for reports

### States
- **Loading**: Displays spinner and "Fetching latest data..." message
- **Error**: Shows user-friendly error message with retry option
- **Success**: Displays formatted stock data in table

## Accessibility

This dashboard is designed with accessibility in mind:
- WCAG AA compliant color contrast ratios
- Semantic HTML structure
- Keyboard navigation support
- Screen reader friendly
- Responsive design for all devices

## Business Use Cases

This dashboard is ideal for:
- **Competitive Analysis**: Quick comparison of competitor stock performance
- **Business Presentations**: Professional design suitable for boardroom displays
- **Market Research**: Track technology sector trends
- **Investment Tracking**: Monitor key technology stocks
- **Report Generation**: Export data for analysis and presentations

## Companies Tracked

1. **Apple Inc.** (AAPL)
2. **Microsoft Corporation** (MSFT)
3. **Alphabet Inc. / Google** (GOOGL)
4. **Meta Platforms Inc.** (META)
5. **Amazon.com Inc.** (AMZN)

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `API_KEY` | Your API Ninjas API key | Yes |

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Serverless function provides fast response times
- Concurrent API calls for optimal performance
- Lightweight frontend (no frameworks)
- Optimized for Core Web Vitals

## Security

- API key stored securely in environment variables
- No client-side exposure of credentials
- CORS properly configured
- Input validation on API endpoints

## License

This project is available for business and educational use.

## Support

For issues or questions, please open an issue in the GitHub repository.

## Credits

- Stock data provided by [API Ninjas](https://api-ninjas.com/)
- Deployed on [Vercel](https://vercel.com/)
