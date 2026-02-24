import React, { useState, useEffect } from "react";

function App() {
    const [points, setPoints] = useState(0);
    const [power, setPower] = useState(1);
    const [autoPerSec, setAutoPerSec] = useState(0);

    const upgrades = [
        { id: 1, name: "Lepsza myszka", cost: 20, powerAdd: 1, autoAdd: 0 },
        { id: 2, name: "Gamingowa mysz", cost: 50, powerAdd: 5, autoAdd: 0 },
        { id: 3, name: "Auto klikacz", cost: 100, powerAdd: 0, autoAdd: 1 },
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setPoints((prev) => prev + autoPerSec);
        }, 1000);

        return () => clearInterval(interval);
    }, [autoPerSec]);

    const getLevel = () => {
        if (points <= 9) return "Newbie";
        if (points <= 49) return "Klikor";
        return "Klikor Maniac";
    };

    const buyUpgrade = (upgrade) => {
        if (points >= upgrade.cost) {
            setPoints((prev) => prev - upgrade.cost);
            setPower((prev) => prev + upgrade.powerAdd);
            setAutoPerSec((prev) => prev + upgrade.autoAdd);
        }
    };

    return (
        <div>
            <Stats
                points={points}
                power={power}
                autoPerSec={autoPerSec}
                level={getLevel()}
            />

            <button onClick={() => setPoints((prev) => prev + power)}>
                Kliknij (+{power})
            </button>

            <button
                onClick={() => setPoints((prev) => prev - 1)}
                disabled={points === 0}
            >
                -1
            </button>

            <button onClick={() => setPoints(0)}>
                Reset
            </button>

            <Shop
                upgrades={upgrades}
                points={points}
                buyUpgrade={buyUpgrade}
            />
        </div>
    );
}

function Stats({ points, power, autoPerSec, level }) {
    return (
        <div>
            <h1>Punkty: {points}</h1>
            <h2>Power: {power}</h2>
            <h3>Auto / sek: {autoPerSec}</h3>
            <h3>Poziom: {level}</h3>
        </div>
    );
}

function Shop({ upgrades, points, buyUpgrade }) {
    return (
        <div>
            <h2>Sklep</h2>
            {upgrades.map((upgrade) => (
                <UpgradeCard
                    key={upgrade.id}
                    upgrade={upgrade}
                    points={points}
                    buyUpgrade={buyUpgrade}
                />
            ))}
        </div>
    );
}

function UpgradeCard({ upgrade, points, buyUpgrade }) {
    return (
        <div>
            <h4>{upgrade.name}</h4>
            <p>Koszt: {upgrade.cost}</p>

            {upgrade.powerAdd > 0 && (
                <p>+{upgrade.powerAdd} mocy</p>
            )}

            {upgrade.autoAdd > 0 && (
                <p>+{upgrade.autoAdd} auto / sek</p>
            )}

            <button
                onClick={() => buyUpgrade(upgrade)}
                disabled={points < upgrade.cost}
            >
                Kup
            </button>
        </div>
    );
}

export default App;
