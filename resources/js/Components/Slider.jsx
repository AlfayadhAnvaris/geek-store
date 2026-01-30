// resources/js/Components/Slider.jsx

import React from "react";

export default function Slider({ sliders = [] }) {

    if (sliders.length === 0) return null;

    return (
        <div className="slider-wrapper mb-4">
            <div className="row">
                {sliders.map((slider, index) => (
                    <div className="col-12" key={index}>
                        <img
                            src={slider.image}
                            className="img-fluid rounded shadow-sm"
                            alt={slider.title ?? "Slider"}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}
