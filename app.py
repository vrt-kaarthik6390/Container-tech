from flask import Flask, render_template, request, redirect, url_for, flash, jsonify
import csv
import os
from datetime import datetime
import re

app = Flask(__name__)
app.secret_key = 'your-secret-key-change-in-production'

# CSV file path
CSV_FILE = 'feedback_data.csv'

def validate_email(email):
    """Simple email validation"""
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return re.match(pattern, email) is not None

def initialize_csv():
    """Create CSV file with headers if it doesn't exist"""
    if not os.path.exists(CSV_FILE):
        with open(CSV_FILE, 'w', newline='', encoding='utf-8') as file:
            writer = csv.writer(file)
            writer.writerow(['timestamp', 'name', 'email', 'feedback'])

def save_feedback_to_csv(name, email, feedback):
    """Save feedback data to CSV file"""
    try:
        with open(CSV_FILE, 'a', newline='', encoding='utf-8') as file:
            writer = csv.writer(file)
            timestamp = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
            writer.writerow([timestamp, name, email, feedback])
        return True
    except Exception as e:
        print(f"Error saving to CSV: {e}")
        return False

@app.route('/')
def index():
    """Render the main feedback form"""
    return render_template('index.html')

@app.route('/submit_feedback', methods=['POST'])
def submit_feedback():
    """Handle feedback form submission"""
    try:
        # Get form data
        name = request.form.get('name', '').strip()
        email = request.form.get('email', '').strip()
        feedback = request.form.get('feedback', '').strip()
        
        # Validation
        errors = []
        
        if not email:
            errors.append('Email is required')
        elif not validate_email(email):
            errors.append('Please enter a valid email address')
        
        if not feedback:
            errors.append('Feedback is required')
        elif len(feedback) < 10:
            errors.append('Please provide more detailed feedback (at least 10 characters)')
        
        # If validation fails, return to form with errors
        if errors:
            for error in errors:
                flash(error, 'error')
            return render_template('index.html', name=name, email=email, feedback=feedback)
        
        # Save to CSV
        if save_feedback_to_csv(name, email, feedback):
            return redirect(url_for('thank_you'))
        else:
            flash('Sorry, there was an error saving your feedback. Please try again.', 'error')
            return render_template('index.html', name=name, email=email, feedback=feedback)
            
    except Exception as e:
        print(f"Error in submit_feedback: {e}")
        flash('An unexpected error occurred. Please try again.', 'error')
        return render_template('index.html')

@app.route('/thankyou')
def thank_you():
    """Render thank you page"""
    return render_template('thankyou.html')

@app.route('/about')
def about():
    """About page"""
    return render_template('about.html')

@app.route('/api/feedback', methods=['POST'])
def api_submit_feedback():
    """API endpoint for AJAX submissions (optional)"""
    try:
        data = request.get_json()
        
        name = data.get('name', '').strip()
        email = data.get('email', '').strip()
        feedback = data.get('feedback', '').strip()
        
        # Validation
        if not email:
            return jsonify({'success': False, 'error': 'Email is required'}), 400
        if not validate_email(email):
            return jsonify({'success': False, 'error': 'Please enter a valid email address'}), 400
        if not feedback:
            return jsonify({'success': False, 'error': 'Feedback is required'}), 400
        if len(feedback) < 10:
            return jsonify({'success': False, 'error': 'Please provide more detailed feedback (at least 10 characters)'}), 400
        
        # Save to CSV
        if save_feedback_to_csv(name, email, feedback):
            return jsonify({'success': True, 'message': 'Thank you for your feedback!'})
        else:
            return jsonify({'success': False, 'error': 'Error saving feedback'}), 500
            
    except Exception as e:
        print(f"Error in API endpoint: {e}")
        return jsonify({'success': False, 'error': 'An unexpected error occurred'}), 500

@app.route('/health')
def health_check():
    """Health check endpoint"""
    return jsonify({'status': 'healthy', 'timestamp': datetime.now().isoformat()})

if __name__ == '__main__':
    # Initialize CSV file on startup
    initialize_csv()
    
    # Run the app
    app.run(
        debug=True,  # Set to False in production
        host='0.0.0.0',  # Allow external connections
        port=5000
    )