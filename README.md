# PC Stress Test Tool

A comprehensive, browser-based stress testing application for PCs with support for CPU, GPU, Memory, and Disk I/O testing. Fully deployable online with zero backend dependencies.

## Features

✨ **Multiple Test Types:**
- **CPU Test**: Intensive mathematical calculations to stress the processor
- **Memory Test**: Allocates and fills memory arrays to test RAM capacity
- **GPU Test**: Canvas-based graphics rendering with particle effects
- **Disk I/O Test**: Simulates disk read/write operations
- **All Tests**: Runs all tests sequentially

⚙️ **Configuration Options:**
- Adjustable test duration (10-600 seconds)
- Three intensity levels: Light, Normal, Heavy
- Real-time metric visualization
- System information display

📊 **Real-time Monitoring:**
- CPU usage percentage
- Memory consumption (MB)
- GPU utilization
- Disk I/O rate
- Live progress bars

💾 **Results Display:**
- Test completion status
- Peak memory usage
- Total CPU time
- Operations count
- Performance metrics

## System Requirements

- Modern web browser (Chrome, Firefox, Safari, Edge)
- 2GB RAM minimum
- Internet connection (for online deployment)
- Hardware capable of running tests (higher specs = better results)

## Installation & Local Use

### Option 1: Direct File Access
1. Clone or download all files to a local folder
2. Open `index.html` in a web browser
3. Start testing immediately

### Option 2: Local Web Server
```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (if http-server is installed)
http-server

# Using Ruby
ruby -run -ehttpd . -p8000
```

Then visit: `http://localhost:8000`

## Online Deployment Options

### 1. **Netlify (Recommended - Free & Easiest)**
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod --dir=.
```

### 2. **GitHub Pages (Free)**
1. Create a GitHub repository
2. Push all files to the `main` branch
3. Go to Settings → Pages
4. Enable GitHub Pages from the `main` branch
5. Access via: `https://yourusername.github.io/stress-test/`

### 3. **Vercel (Free)**
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

### 4. **AWS S3 + CloudFront**
1. Create S3 bucket
2. Enable static website hosting
3. Upload all files
4. Create CloudFront distribution

### 5. **Google Cloud Storage**
```bash
gsutil -m cp -r ./* gs://your-bucket-name/
```

### 6. **Traditional Web Host**
- Upload all files via FTP/SFTP to your hosting provider
- Ensure `.html`, `.css`, and `.js` files are in the root directory
- Access via your domain URL

## File Structure

```
stress-test/
├── index.html          # Main HTML structure
├── styles.css          # Styling and responsive design
├── app.js              # Test logic and engine
├── README.md           # This file
└── .gitignore         # Git ignore file (optional)
```

## Usage Guide

### Starting a Test
1. **Select Test Type**: Click one of the five test buttons:
   - ⚡ CPU Test
   - 💾 Memory Test
   - 🎮 GPU Test
   - 💿 Disk Test
   - 🔥 All Tests

2. **Configure Settings**:
   - Set test duration (10-600 seconds)
   - Choose intensity level (Light/Normal/Heavy)

3. **Start Test**: Click the "Start Test" button

4. **Monitor Progress**: Watch real-time metrics on the dashboard

5. **View Results**: Results display automatically upon completion

### Control Buttons
- **Start Test**: Begin the selected stress test
- **Stop Test**: Halt the current test (enabled during testing)
- **Reset Results**: Clear results and reset metrics to zero

## Test Descriptions

### CPU Test
Performs intensive mathematical calculations using:
- Square root operations
- Trigonometric functions (sine, cosine)
- Rapid iterations

**What it measures:**
- CPU computational power
- Math operation throughput
- System responsiveness under CPU load

### Memory Test
Allocates arrays of random data in batches
- Creates memory chunks based on intensity
- Measures peak memory consumption
- Simulates memory-intensive applications

**What it measures:**
- Available RAM capacity
- Memory allocation speed
- System stability under memory pressure

### GPU Test
Renders animated graphics with:
- Particle effects
- Gradient fills
- Continuous canvas drawing

**What it measures:**
- Graphics rendering performance
- GPU utilization
- Frame rate stability
- Browser rendering engine efficiency

### Disk I/O Test
Creates and processes large data blobs
- Simulates file read/write operations
- Generates temporary data structures

**What it measures:**
- Data processing speed
- Browser cache performance
- System I/O capacity

### All Tests
Runs all four tests sequentially for comprehensive system evaluation

## Performance Tips

1. **Close Background Applications**: Maximize available system resources
2. **Disable Intensive Browser Extensions**: Some extensions consume resources
3. **Use Heavy Intensity Cautiously**: May cause system slowdown
4. **Monitor System Temperature**: Use external tools to track temperature
5. **Allow Cooling Periods**: Between consecutive tests, let the system cool

## Results Interpretation

- **High CPU %**: Good processor performance
- **Low Memory Peak**: Efficient RAM management or small test size
- **High GPU %**: Strong graphics processing capability
- **Disk I/O Rate**: System's data processing efficiency

## Browser Compatibility

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome | ✅ Excellent | Best performance |
| Firefox | ✅ Excellent | Reliable execution |
| Safari | ✅ Good | Some GPU features limited |
| Edge | ✅ Excellent | Similar to Chrome |
| Opera | ✅ Good | Chromium-based |

## Security & Safety

⚠️ **Important Warnings:**
- Stress testing generates significant heat
- Monitor CPU/GPU temperatures during testing
- Use appropriate cooling solutions
- Do not run extended tests on older hardware
- Stop immediately if system becomes unstable
- Not responsible for hardware damage

## Troubleshooting

### Test Won't Start
- Clear browser cache
- Check browser console for errors (F12 → Console)
- Try a different browser
- Reduce intensity level

### Tests Run Slowly
- Close other applications
- Check available system resources
- Reduce test duration
- Use Light intensity

### GPU Test Not Working
- Ensure WebGL is enabled in browser
- Check if graphics drivers are updated
- Some browsers have GPU rendering disabled
- Try a different browser

### Memory Test Crashes
- Reduce intensity level
- Use shorter duration
- Ensure sufficient free RAM
- Close other memory-intensive applications

## Advanced Configuration

Edit `app.js` to customize:

```javascript
// Line 183: Adjust CPU iteration count
const iterations = Math.floor(1000000 * multiplier);

// Line 215: Adjust memory chunk size
const chunkSize = Math.floor(1000000 * multiplier);

// Line 244: Adjust GPU shape count
const shapeCount = Math.floor(100 * multiplier);
```

## License

Free to use and modify for personal and commercial purposes.

## Support

For issues, questions, or suggestions:
1. Check browser console for error messages (F12)
2. Review this README
3. Try troubleshooting steps
4. Test with different browser
5. Clear cache and try again

## Version History

**v1.0** (Current)
- Initial release
- CPU, Memory, GPU, Disk tests
- Real-time monitoring
- Multiple intensity levels
- Cross-browser support

## Credits

Developed as a comprehensive stress testing tool for system performance evaluation.

---

**Disclaimer**: This tool is provided as-is. Users assume all responsibility for system safety and any potential damages from stress testing. Always monitor system health and use appropriate safety measures.
