import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import dress1 from '../assets/images (3).jpg'
import './DressCards.css';
function DressCards(props) {
  return (
    <Row xs={1} md={2} className="g-4">
      {Array.from({ length: 1 }).map((_, idx) => (
        <Col key={idx}>
          <Card style={{width : "15rem" , margin : '25px'}}>
            <Card.Img variant="top" style={{ width: '100%', height: '200px', objectFit: 'cover' }} src="https://i.pinimg.com/736x/49/de/78/49de7872d59ca0783012abbd41edd000.jpg" />
            <Card.Body>
              <Card.Title>{props.title}</Card.Title>
              <Card.Text>
                {props.description}
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
}

export default DressCards;