import cv2
import time

def main():
    # Load OpenCV's pre-trained Haar cascades for face and eye detection
    face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
    eye_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_eye.xml')

    # Start video capture (0 is usually the default webcam)
    cap = cv2.VideoCapture(0)
    
    if not cap.isOpened():
        print("Error: Could not open webcam.")
        return

    print("Starting camera... Press 'q' to quit.")
    
    last_eye_time = 0.0

    while True:
        # Read a frame from the webcam
        ret, frame = cap.read()
        if not ret:
            print("Failed to grab frame.")
            break

        # Convert to grayscale for Haar Cascade detection
        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)

        # Detect faces in the frame
        faces = face_cascade.detectMultiScale(gray, scaleFactor=1.3, minNeighbors=5, minSize=(30, 30))

        # Flag to track if any eyes are looking in this specific frame
        current_eye_contact = False

        for (x, y, w, h) in faces:
            # Region of interest (ROI) for the face, to search for eyes within the face
            roi_gray = gray[y:y+h, x:x+w]
            roi_color = frame[y:y+h, x:x+w]

            # Detect eyes within the face bounding box
            # Increasing minNeighbors to reduce false positives
            eyes = eye_cascade.detectMultiScale(roi_gray, scaleFactor=1.1, minNeighbors=10, minSize=(15, 15))

            if len(eyes) > 0:
                current_eye_contact = True

            for (ex, ey, ew, eh) in eyes:
                # Draw a green box around each detected eye
                cv2.rectangle(roi_color, (ex, ey), (ex+ew, ey+eh), (0, 255, 0), 2)
                
            # Optionally, you can also draw a blue box around the face
            # cv2.rectangle(frame, (x, y), (x+w, y+h), (255, 0, 0), 2)

        # Update last eye time if we saw eyes this frame
        if current_eye_contact:
            last_eye_time = time.time()

        # Check if we should still consider it eye contact based on the 0.5s delay
        eye_contact = (time.time() - last_eye_time) <= 0.5

        # Display status on the screen
        if eye_contact:
            cv2.putText(frame, "Eye Contact: YES", (30, 50), cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 255, 0), 2, cv2.LINE_AA)
            print("EYE_CONTACT: YES", flush=True)
        else:
            cv2.putText(frame, "Eye Contact: NO", (30, 50), cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 0, 255), 2, cv2.LINE_AA)
            print("EYE_CONTACT: NO", flush=True)

        # Display the resulting frame
        cv2.imshow('Eye Contact Detector', frame)

        # Break the loop if 'q' is pressed
        if cv2.waitKey(1) & 0xFF == ord('q'):
            break

    # Release the capture and close windows
    cap.release()
    cv2.destroyAllWindows()

if __name__ == "__main__":
    main()
      