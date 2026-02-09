// Utility function to share pages using the Web Share API
export function sharePage(pageName) {
  const pageUrls = {
    terms: '/terms',
    about: '/about-us',
    contact: '/contact'
  };

  const pageTitles = {
    terms: 'Terms & Conditions',
    about: 'About Us',
    contact: 'Contact Us'
  };

  const pageDescriptions = {
    terms: 'Review our service policies and user agreements',
    about: 'Learn about our mission, team, and history',
    contact: 'Reach out to our team and send us messages'
  };

  if (navigator.share) {
    navigator.share({
      title: pageTitles[pageName],
      text: pageDescriptions[pageName],
      url: window.location.origin + pageUrls[pageName]
    })
    .then(() => console.log('Successful share'))
    .catch((error) => console.log('Error sharing', error));
  } else {
    // Fallback for browsers that don't support Web Share API
    const url = window.location.origin + pageUrls[pageName];
    navigator.clipboard.writeText(url).then(() => {
      alert(`Link copied to clipboard: ${url}`);
    });
  }
}

// Function to share all pages at once
export function shareAllPages() {
  const allPagesText = `Check out our website pages:
- Terms & Conditions: ${window.location.origin}/terms
- About Us: ${window.location.origin}/about-us
- Contact Us: ${window.location.origin}/contact`;

  if (navigator.share) {
    navigator.share({
      title: 'Our Website Pages',
      text: allPagesText,
      url: window.location.origin
    })
    .then(() => console.log('Successful share'))
    .catch((error) => console.log('Error sharing', error));
  } else {
    navigator.clipboard.writeText(allPagesText).then(() => {
      alert('Links copied to clipboard');
    });
  }
}
