import Card from './Card'
import Footer from './Footer'

const Home = () => {
  const cardData = [
    {
      title: 'Services',
      description: 'Explore our comprehensive range of professional services tailored to meet your needs.',
      icon: '🛠️',
      link: '/services'
    },
    {
      title: 'Communication',
      description: 'Stay connected with seamless communication tools and real-time collaboration features.',
      icon: '💬',
      link: '/contact'
    },
    {
      title: 'Features',
      description: 'Discover powerful features designed to enhance your productivity and workflow.',
      icon: '⚡',
      link: '/about'
    }
  ];

  return (
    <div className="dashboard">
      <main className="main-content">
        <div className="content-wrapper">
          <h1>WELCOME TO GARDEN</h1>
          <div className="cards-container">
            {cardData.map((card, index) => (
              <Card
                key={index}
                title={card.title}
                description={card.description}
                icon={card.icon}
                link={card.link}
                image={card.image}
              />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
