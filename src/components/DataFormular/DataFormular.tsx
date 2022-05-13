import React, { useState } from "react";
import { Button, Form, FormControl, FormGroup, FormLabel } from "react-bootstrap";
import "./DataFormular.css"

const regex = /^(\d{2})\.(\d{2})\.(\d{4})$/;

interface dataFormularProps {
    setAdults: (count: number) => void;
    setChildren: (count: number) => void;
}

export const DataFormular = ({ setAdults, setChildren }: dataFormularProps,) => {

    const [adultValue, setAdultVal] = useState(0);
    const [childValue, setChildVal] = useState(0);


    return (
        <Form className="dataFormular col-4">
            <h3>Hotel room search</h3>

            <FormGroup className="form-wrapper">
                <div className="input-slot">
                    <FormLabel>No. of adults</FormLabel>
                    <FormControl id="adultCount" type="number" defaultValue={adultValue} onChange={e => setAdultVal(Number(e.target.value))} />
                </div>
                <div className="input-slot">
                    <FormLabel>No. of children</FormLabel>
                    <FormControl id="childrenCount" type="number" defaultValue={childValue} onChange={e => setChildVal(Number(e.target.value))} />
                </div>
                <div className="input-slot">
                    <FormLabel>Duration to stay in days</FormLabel>
                    <FormControl id="duration" type="number" defaultValue={0} />
                </div>

                <Button className="searchButton" onClick={e => {
                    setAdults(adultValue);
                    setChildren(childValue.valueOf());
                }} children="Search" />

            </FormGroup>
        </Form>
    )
}

export default DataFormular;
