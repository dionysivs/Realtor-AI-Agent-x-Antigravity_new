import ChatWidget from "@/components/ChatWidget/ChatWidget";

export default function TestLanding() {
    return (
        <div style={{ padding: '2rem', fontFamily: 'sans-serif', color: '#fff' }}>
            <h1>Simple Test Page</h1>
            <p>This is a bare-bones page to test the ChatWidget functionality.</p>

            <div style={{ marginTop: '2rem', padding: '1rem', border: '1px dashed #666' }}>
                <h2>Instructions</h2>
                <ul>
                    <li>Click the chat bubble in the bottom right.</li>
                    <li>Test the "Buy", "Sell", and "Rent" flows.</li>
                    <li>Verify lead capture inputs.</li>
                </ul>
            </div>

            <ChatWidget />
        </div>
    );
}
