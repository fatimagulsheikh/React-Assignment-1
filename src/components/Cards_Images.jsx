
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';


function Cards({ title, description, duration, img }) {
  return (
      


    <Card style={{ width: "20rem" }} className="shadow-sm">
      <Card.Img variant="top" src={img} />

      <Card.Body>
        <Card.Title>{title}</Card.Title>

        <Card.Text style={{ minHeight: "80px" }}>
          {description}
        </Card.Text>
        <div className="d-flex justify-content-between align-items-center">
          <Button variant="primary">Enroll Now</Button>

          <span style={{ fontWeight: "500" }}>
            Duration <br />
            {duration}
          </span>
        </div>
      </Card.Body>
    </Card>
  );
}



export default Cards;


