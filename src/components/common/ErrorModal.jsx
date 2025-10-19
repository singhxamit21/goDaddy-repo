import { Button, Modal } from "react-bootstrap";
import { SOMETHING_WENT_WRONG } from "./constants";

export default function ErrorModal({ ...props }) {
    const { show, onHide, message } = props;
  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Error</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>{message || SOMETHING_WENT_WRONG}</p>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
