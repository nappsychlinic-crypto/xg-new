export interface AuditCategoryFeedback {
    importance: string;
    scores: {
        gt4: string;
        btw2and4: string;
        lt2: string;
    };
}

export const AUDIT_DATA: Record<string, AuditCategoryFeedback> = {
    "Leadership & Management Endorsement": {
        "importance": "International Expansion requires clear management endorsement and accountability. Without such a clear endorsement from the top, the company will not have the necessary resources and sustained focus to make breakthroughs in international markets.",
        "scores": {
            "gt4": "There is a clear mandate from the company's leadership to grow the business in international markets. It is important that progress continues to be reviewed at board meetings to ensure appropriate resources are made available and plans are adjusted when needed according to the reality you find on the ground.",
            "btw2and4": "There is insufficient mandate from the company's leadership. Before any major investment is made to develop your International Expansion, it is important that the company's leadership endorses International Expansion as a strategic priority and appoints a member of the board as responsible and accountable for such an initiative.",
            "lt2": "You're not ready yet. Unless you have the endorsement of the company's leadership, you will not have the necessary resources and sustained focus to make progress in international markets."
        }
    },
    "Planning - Opportunity Assessment": {
        "importance": "The largest markets are not always those that present the highest opportunities. It is important that you evaluate international markets based on several factors that will help you understand short and mid-long term returns you may be able to obtain. Factors such as ease of access are likely more important factors when prioritizing markets to target, especially if you still have limited experience and presence in international markets.",
        "scores": {
            "gt4": "You seem to have a clear understanding of which are the priority markets you should address first. If this assessment has not been carried out through in-market engagement with potential buyers, there is a possibility that you may find a different reality when you start your business development activities. Be ready to adjust and adapt.",
            "btw2and4": "Seems like you still have work to do in understanding which are the markets that represent the highest opportunities for your company. We propose you engage specialists in each market in order to validate your assumptions and finalize a list of market that present the highest opportunity for your company in the short term.",
            "lt2": "You're not ready yet. International Expansion is not just about getting on a plane to visit markets. It is important that you identify markets that are easy to access and prioritize them based on the market size and expected growth. This will require investing in research activities that can be done in-house of by specialists located in the target markets."
        }
    },
    "Planning - Capability Assessment": {
        "importance": "The fact that you have identified markets that present growth opportunities does not mean that you will be able to succeed. Success will also depends on your capabilities as a company and whether you're ready to convey trust and meet the pre and post sales requirements that customers in those markets will expect and demand.",
        "scores": {
            "gt4": "You seem to have a clear understanding of which are the capabilities required to meet the demands on customers and partners in the target markets. If this assessment has not been carried out through in-market engagement with potential buyers, there is a possibility that you may find a different reality when you start your business development activities. Be ready to adjust and adapt.",
            "btw2and4": "Seems like you still have work to do in understanding which are the capabilities required to meet the demands and needs of customers and partners. We propose you engage a local business development agency for an initial 3 month time in order to promote your offering in the market and check if your offering, pre and post sales response times and overall incentives are competitive for you to become a credible alternative to existing brands.",
            "lt2": "You're not ready yet. Seems like you still don't know if you have the necessary capabilities to be a credible supplier and an alternative to existing brands. Before you commit large investments, it's important that you test each priority market and whether you are able to meet the requirements that customers and partners will have."
        }
    },
    "GTM - Asset Development": {
        "importance": "Unlike business development in your domestic market, communication with customers when going international is more indirect than direct. Things like time zone or the cost of international calls are barriers to quick and direct communications between brands and their customers / partners. International customers will engage with your brand through your website and assets you have available, rather than through direct engagement with you and your sales team. As a result, having the right sales support assets is important for brands to develop their business, in particular when depending on distributor partners that need to sell your product and services on your behalf.",
        "scores": {
            "gt4": "You seem to have well structured sales support assets for customers and partners to understand your proposition. Make sure that you keep these assets up to date, adding new references and case studies as well as new launches.",
            "btw2and4": "Seems like your sales support assets are not complete yet. Especially if you rely on distributors, it is important that you help them understand which are they 2-3 key elements of your proposition that makes you different, and make sure that your assets (e.g. website, catalogue, brochures, Social Media posts...) reflect those elements and are supported with references and case studies that convey trust to new potential customers.",
            "lt2": "You're not ready yet. Your business development efforts will be ineffective if you do not have the appropriate sales support assets that convey why are you better than alternative brands, and can provide references that convey trust to buyers that haven't heard about you. Invest in building your brand assets first before investing in International Expansion efforts."
        }
    },
    "GTM - Business Development": {
        "importance": "While having the right assets is important, they will be ineffective without using them for demand generation activities. Such demand generation activities will require investments in a sales team with a focus on International Expansion efforts, online lead generation efforts through Social Media as well as Pay Per Click campaigns, and the development of a distribution channel that will represent and promote your brand in the target markets.",
        "scores": {
            "gt4": "You seem to have strong business development capabilities. Keep training your sales teams and distributor partners, and reviewing your partner incentive structures to ensure they remain competitive compared to alternative brands.",
            "btw2and4": "Seems like your Business Development capabilities are insufficient. It is important that your business development efforts include a combination of direct (through your own teams), indirect (through channel partners) and online lead generation activities.",
            "lt2": "You're not ready yet. Ensure that you have dedicated sales people focused on International Expansion, a competitive partner incentive program and sufficient online presence to engage with partners and customers across markets."
        }
    },
    "Systems & Processes": {
        "importance": "Investing in International Expansion requires support processes and systems that will ensure that leads are managed effectively, quotations and invoices are issued promptly and any enquiries or claims are processed quickly. To achieve this in a cost efficient manner, it is important that companies implement the right processes and support systems.",
        "scores": {
            "gt4": "You seem to have strong processes and systems to manage your International Expansion process. It is important to you keep monitoring your service KPIs to identify areas that need additional automation or improvements to your existing processes.",
            "btw2and4": "Seems like your systems and processes are still not sufficient to support your International Expansion. Review your internal pre and post sales processes and invest in systems that will help you be more efficient and effective in your International Expansion efforts. Prioritize CRMs and Document Sharing platforms to shorten your sales cycles.",
            "lt2": "You're not ready yet. You lack the systems and processes needed to support your International Expansion process. It is unlikely that you will be able to support such efforts and gain returns on any investments made."
        }
    }
};
