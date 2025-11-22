export class AgentLogic {
    constructor() {
        this.state = 'INITIAL';
        this.data = {};
    }

    process(userMessage) {
        const lowerMsg = userMessage.toLowerCase();

        // Global intent check (allows user to switch context or start immediately)
        if (this.state === 'INITIAL' || this.state === 'INTENT_CLASSIFICATION') {
            if (lowerMsg.includes('buy')) {
                this.state = 'BUY_FLOW';
                this.data.intent = 'buy';
                this.step = 'budget';
                return "Excellent choice. Toronto has some magnificent properties. What is your approximate budget?";
            } else if (lowerMsg.includes('sell')) {
                this.state = 'SELL_FLOW';
                this.data.intent = 'sell';
                this.step = 'address';
                return "I can certainly help with that. To get started, could you please provide the address of the property you're looking to sell?";
            } else if (lowerMsg.includes('rent')) {
                this.state = 'RENT_FLOW';
                this.data.intent = 'rent';
                this.step = 'budget';
                return "Understood. What is your monthly budget for a rental?";
            } else if (this.state === 'INITIAL') {
                this.state = 'INTENT_CLASSIFICATION';
                return "Hello! Are you looking to buy, sell, or rent a property in Toronto today?";
            }
        }

        switch (this.state) {
            case 'INTENT_CLASSIFICATION':
                return "I specialize in helping clients buy, sell, or rent. Which of these are you interested in?";
            case 'BUY_FLOW':
                return this.handleBuyFlow(lowerMsg);
            case 'SELL_FLOW':
                return this.handleSellFlow(lowerMsg);
            case 'RENT_FLOW':
                return this.handleRentFlow(lowerMsg);
            case 'PRIVACY_CONSENT':
                return this.handlePrivacyConsent(lowerMsg);
            case 'LEAD_CAPTURE':
                return this.handleLeadCapture(lowerMsg);
            case 'COMPLETED':
                return "I have your information. One of our premium agents will contact you shortly. Is there anything else?";
            default:
                return "How can I help you?";
        }
    }

    handleBuyFlow(msg) {
        if (this.step === 'budget') {
            this.data.budget = msg;
            this.step = 'location';
            return "Noted. And which specific neighborhoods or areas in Toronto are you interested in? (e.g., 'Yorkville', 'Queen & Spadina')";
        } else if (this.step === 'location') {
            this.data.location = msg;
            this.step = 'listing_review';
            return this.getMockListings(this.data.intent, msg, this.data.budget);
        } else if (this.step === 'listing_review') {
            // User has seen listings, now ask for timeline
            this.data.selectedListing = msg; // Assuming they might mention one, or just continue
            this.step = 'timeline';
            return "Excellent choice. When are you looking to move?";
        } else if (this.step === 'timeline') {
            this.data.timeline = msg;
            this.state = 'PRIVACY_CONSENT';
            return "Perfect. Before we proceed to schedule a viewing, please confirm you are comfortable sharing your contact details with our senior realtor. (Yes/No)";
        }
        return "Could you clarify that?";
    }

    handleSellFlow(msg) {
        if (this.step === 'address') {
            this.data.address = msg;
            this.step = 'timeline';
            return "Thank you. How soon are you looking to list the property?";
        } else if (this.step === 'timeline') {
            this.data.timeline = msg;
            this.step = 'price';
            return "Understood. Do you have a rough price expectation in mind?";
        } else if (this.step === 'price') {
            this.data.price = msg;
            this.state = 'PRIVACY_CONSENT';
            return "We can definitely work with that. To schedule a valuation, I'll need your contact details. Are you okay with providing your name and phone number? (Yes/No)";
        }
        return "Could you clarify that?";
    }

    handleRentFlow(msg) {
        if (this.step === 'budget') {
            this.data.budget = msg;
            this.step = 'location';
            return "Got it. Which areas do you prefer? (e.g., 'Liberty Village', 'Yonge & Eglinton')";
        } else if (this.step === 'location') {
            this.data.location = msg;
            this.step = 'listing_review';
            return this.getMockListings(this.data.intent, msg, this.data.budget);
        } else if (this.step === 'listing_review') {
            this.data.selectedListing = msg;
            this.state = 'PRIVACY_CONSENT';
            return "If you'd like to see any of these in person, I can arrange that. Are you okay with sharing your contact info so our agent can reach out? (Yes/No)";
        }
        return "Could you clarify that?";
    }

    handlePrivacyConsent(msg) {
        if (msg.includes('yes') || msg.includes('sure') || msg.includes('ok')) {
            this.state = 'LEAD_CAPTURE';
            this.step = 'name';
            return "Thank you. May I have your full name?";
        } else {
            return "I understand. Feel free to browse our website anonymously. If you change your mind, I'm here to help.";
        }
    }

    handleLeadCapture(msg) {
        if (this.step === 'name') {
            this.data.name = msg;
            this.step = 'email';
            return `Pleasure to meet you, ${msg}. What is the best email address to reach you at?`;
        } else if (this.step === 'email') {
            this.data.email = msg;
            this.step = 'phone';
            return "And a phone number where our realtor can reach you for a quick chat?";
        } else if (this.step === 'phone') {
            this.data.phone = msg;
            this.state = 'COMPLETED';
            return "Thank you. I've scheduled a tentative meeting request with our senior realtor. They will contact you shortly to confirm. Have a wonderful day!";
        }
        return "Could you please provide that information?";
    }

    getMockListings(type, location, budget) {
        // In a real app, this would query an API.
        // Returning a special object structure that the UI can parse.
        // For now, we return a JSON string that the UI will need to detect and render specially, 
        // or we return a plain text description with links. 
        // Given the requirement for "clickable to view on google maps", we'll format it as markdown links.

        const listings = [
            { address: `123 ${location} Ave`, price: type === 'rent' ? '$2,500/mo' : '$850,000', link: `https://www.google.com/maps/search/?api=1&query=123+${location}+Ave+Toronto` },
            { address: `456 ${location} St`, price: type === 'rent' ? '$2,800/mo' : '$1,200,000', link: `https://www.google.com/maps/search/?api=1&query=456+${location}+St+Toronto` },
            { address: `789 ${location} Blvd`, price: type === 'rent' ? '$3,200/mo' : '$2,100,000', link: `https://www.google.com/maps/search/?api=1&query=789+${location}+Blvd+Toronto` },
            { address: `101 ${location} Rd`, price: type === 'rent' ? '$1,900/mo' : '$650,000', link: `https://www.google.com/maps/search/?api=1&query=101+${location}+Rd+Toronto` },
            { address: `202 ${location} Way`, price: type === 'rent' ? '$4,500/mo' : '$3,500,000', link: `https://www.google.com/maps/search/?api=1&query=202+${location}+Way+Toronto` }
        ];

        let response = `Here are 5 listings in ${location} that match your criteria:\n\n`;
        listings.forEach(l => {
            response += `• [${l.address} (${l.price})](${l.link})\n`;
        });
        response += `\nClick any address to view on map. Which one interests you?`;

        return response;
    }
}
