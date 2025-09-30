"""
Flask Portfolio Website
======================
A professional personal portfolio website built with Flask
Author: Awais Syed 
Emial: awaissyed1212@gmail.com
Features: Multiple pages, contact form, responsive design
"""

from flask import Flask, render_template, request, flash, redirect, url_for
from flask_wtf import FlaskForm
from wtforms import StringField, TextAreaField, SubmitField
from wtforms.validators import DataRequired, Email, Length
import os

app = Flask(__name__)
app.secret_key = 'your_secret_key_change_in_production'

# Contact form using WTForms
class ContactForm(FlaskForm):
    name = StringField('Name', validators=[DataRequired(), Length(min=2, max=50)])
    email = StringField('Email', validators=[DataRequired(), Email()])
    subject = StringField('Subject', validators=[DataRequired(), Length(min=5, max=100)])
    message = TextAreaField('Message', validators=[DataRequired(), Length(min=10, max=500)])
    submit = SubmitField('Send Message')

# Home page route
@app.route('/')
def home():
    return render_template('index.html', title='Home')

# About page route
@app.route('/about')
def about():
    return render_template('about.html', title='About Me')

# Projects page route
@app.route('/projects')
def projects():
    # Sample project data
    projects_data = [
        {
            'title': 'Command-Line Calculator',
            'description': 'A professional calculator with error handling and continuous operation',
            'technologies': ['Python', 'Error Handling', 'CLI'],
            'github_url': '#'
        },
        {
            'title': 'To-Do List Manager', 
            'description': 'Feature-rich task management with persistent storage and search',
            'technologies': ['Python', 'File I/O', 'OOP'],
            'github_url': '#'
        },
        {
            'title': 'News Headlines Scraper',
            'description': 'Ethical web scraper for news headlines with robots.txt compliance',
            'technologies': ['Python', 'BeautifulSoup', 'Requests'],
            'github_url': '#'
        },
        {
            'title': 'REST API with Flask',
            'description': 'Complete user management API with CRUD operations and testing',
            'technologies': ['Flask', 'REST API', 'JSON', 'Testing'],
            'github_url': '#'
        },
        {
            'title': 'Sales Data Analysis',
            'description': 'Comprehensive data analysis with Pandas and visualizations',
            'technologies': ['Pandas', 'Matplotlib', 'Data Analysis'],
            'github_url': '#'
        }
    ]
    return render_template('projects.html', title='Projects', projects=projects_data)

# Skills page route
@app.route('/skills')
def skills():
    skills_data = {
        'programming_languages': ['Python', 'JavaScript', 'HTML', 'CSS'],
        'frameworks': ['Flask', 'Bootstrap', 'Jinja2'],
        'tools': ['Git', 'VS Code', 'Postman', 'Jupyter'],
        'databases': ['SQLite', 'MySQL', 'PostgreSQL'],
        'concepts': ['REST API', 'Web Scraping', 'Data Analysis', 'OOP']
    }
    return render_template('skills.html', title='Skills', skills=skills_data)

# Contact page route
@app.route('/contact', methods=['GET', 'POST'])
def contact():
    form = ContactForm()

    if form.validate_on_submit():
        # Process form data
        name = form.name.data
        email = form.email.data
        subject = form.subject.data
        message = form.message.data

        # In a real application, you would send email or save to database
        print(f"Contact form submission:")
        print(f"Name: {name}")
        print(f"Email: {email}")
        print(f"Subject: {subject}")
        print(f"Message: {message}")

        flash('Thank you for your message! I will get back to you soon.', 'success')
        return redirect(url_for('contact'))

    return render_template('contact.html', title='Contact', form=form)

# Resume/CV download route
@app.route('/resume')
def resume():
    flash('Resume download feature - implement file download here', 'info')
    return redirect(url_for('home'))

if __name__ == '__main__':
    print("🚀 Starting Flask Portfolio Website...")
    print("📍 Website will be available at: http://localhost:5000")
    print("📋 Available pages:")
    print("   • Home: http://localhost:5000/")
    print("   • About: http://localhost:5000/about")
    print("   • Projects: http://localhost:5000/projects")
    print("   • Skills: http://localhost:5000/skills")
    print("   • Contact: http://localhost:5000/contact")
    print("\n✨ Portfolio website ready!")

    app.run(host='0.0.0.0', port=5000, debug=True)
