import React, { useState } from "react";
import { Button, Form, FormControl, FormGroup, FormLabel } from "react-bootstrap";

const regexName = /^(\w{2,42})$/;

interface bookingFormularProps {
    selectedRoom: {};
}

export const BookingFormular = (elem: bookingFormularProps,) => {

    const [lastname, setLastName] = useState("");
    const [firstname, setFirstName] = useState("");
    const [formError, setFormError] = useState("");
    
    const handleSubmit = () => {
        if(lastname.match(regexName)){
            alert();
        }
    }


    return (
        <Form className="dataFormular col-4">
            <h3>Bookingformular</h3>

            <FormGroup onSubmit={handleSubmit} className="form-wrapper">
                <div className="input-slot">
                    <FormLabel>No. of adults</FormLabel>
                    <FormControl id="adultCount" type="name" value={lastname} onChange={e => setLastName(String(e.target.value))} />
                </div>
                <div className="input-slot">
                    <FormLabel>No. of children</FormLabel>
                    <FormControl id="childrenCount" type="name" value={firstname} onChange={e => setFirstName(String(e.target.value))} />
                </div>
                <div className="input-slot">
                    <FormLabel>Duration to stay in days</FormLabel>
                    <FormControl id="duration" type="number" defaultValue={0} />
                </div>

                <Button className="btn btn-primary" type="submit" children="Submit" />

            </FormGroup>
        </Form>
    )
}

export default BookingFormular;
