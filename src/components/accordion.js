import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Accordion from "@material-ui/core/Accordion";
import AccordionSummary from "@material-ui/core/AccordionSummary";
import AccordionDetails from "@material-ui/core/AccordionDetails";
import Typography from "@material-ui/core/Typography";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";

const useStyles = makeStyles((theme) => ({
  root: {
    width: "100%"
  },
  heading: {
    fontSize: theme.typography.pxToRem(16),
    fontWeight: theme.typography.fontWeightRegular
  }
}));

const AccordionComponent = () => {
  const classes = useStyles();

  const faqs = [
    {
      question: "What is your professional background?",
      answer:
        "I am a Product Associate at DeltaX, with experience in product analysis, user experience research, product workflows, and technical documentation. I enjoy connecting business needs with thoughtful product solutions."
    },
    {
      question: "What do you currently work on?",
      answer:
        "I work on product initiatives involving user journeys, usability analysis, feature improvements, product documentation, and collaboration with design and engineering teams. I also explore AI-powered product experiences through my personal projects."
    },
    {
      question: "What tools and technologies do you use?",
      answer:
        "My toolkit includes Figma, Microsoft Clarity, Power BI, SQL, Python, Canva, and modern AI tools. I use them for product research, behavioural analysis, prototyping, data insights, and building product experiences."
    },
    {
      question: "What are your career interests?",
      answer:
        "I am interested in AI Product Management, product strategy, user experience, and building technology that solves meaningful problems. I enjoy combining analytical thinking, creativity, and communication to shape better products."
    }
  ];

  return (
    <div className="accordion-container">
      <div className="accordion-sub-container">
        <div className={classes.root}>
          <h2 style={{ fontWeight: "normal", color: "#333" }}>
            People also ask
          </h2>

          {faqs.map((faq, index) => (
            <Accordion key={index}>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls={`panel${index + 1}-content`}
                id={`panel${index + 1}-header`}
              >
                <Typography className={classes.heading}>
                  {faq.question}
                </Typography>
              </AccordionSummary>

              <AccordionDetails>
                <Typography>{faq.answer}</Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AccordionComponent;
