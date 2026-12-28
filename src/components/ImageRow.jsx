const ImageRow = ({ items, imageRounded = '8px', textColor = '#333' }) => {
  // Guard clause in case the items array is empty or missing
  if (!items || items.length === 0) return null;

  return (
    <div style={styles.container}>
      {items.map((item, index) => (
        <div key={item.id || index} style={styles.card}>
          <img
            src={item.src}
            alt={item.label}
            style={{ ...styles.image }}
          />
          <p style={{ ...styles.caption }}>
            {item.label}
          </p>
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    padding: '20px',
  },
  card: {
    textAlign: 'center',
    flex: '1 1 400px', // Grows, shrinks, and sets a base width
    maxWidth: '400px',
  },
  image: {
    width: '80%',
    height: '80%',
    objectFit: 'cover',

  },
  caption: {
    marginTop: '12px',
    textAlign: 'center',
    fontWeight: '500',
    fontSize: '1.1rem',
    fontFamily: 'system-ui, sans-serif',
  },
};

export default ImageRow;
