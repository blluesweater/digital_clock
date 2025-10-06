import React, { useState, useEffect } from 'react';

function DigitalClock() {

    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timeid = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => {clearInterval(timeid)};
    }, []);

    function formatTimeUnit(unit) {
        let hours = time.getHours();
        const minutes = time.getMinutes();
        const seconds = time.getSeconds();
        const meridiem = hours >= 12 ? 'PM' : 'AM';

        hours = hours % 12 || 12;

        return `${hours}:${minutes}:${seconds} ${meridiem}`;
    }


    return (
        <div>
            <div className='text-center text-white text-9xl font-mono '>{formatTimeUnit()}</div>
        </div>
    )
}

export default DigitalClock;