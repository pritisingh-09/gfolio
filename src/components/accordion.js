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

const FAQ = [
  {
    id: "panel1",
    question: "What is your professional background?",
    answer:
      "I'm a product manager with an engineering background. I'm currently a Product Associate at DeltaX, working across hyperlocal commerce, fintech, and enterprise AI products. Before that, I was a Product Analyst Intern at DeltaX, designing user journeys and Figma prototypes for ad-tech products. I'm a B.E. graduate in AI and Machine Learning."
  },
  {
    id: "panel2",
    question: "What technologies and tools do you work with?",
    answer:
      "I work with SQL, Python, LLMs, and AI agents. For product work, I use Figma, Microsoft Clarity, Power BI, and Google Analytics. I also build functional prototypes in Next.js and React."
  },
  {
    id: "panel3",
    question: "Where have you worked in the past?",
    answer:
      "I've worked at DeltaX as a Product Associate and Product Analyst Intern, at Elfoxis Digital as a Web Developer Intern, and at The Scribe Co as a Technical Documentation Intern."
  },
  {
    id: "panel4",
    question: "What kind of roles are you looking for?",
    answer:
      "I'm looking for AI product manager roles where I can own product discovery, define requirements, and ship AI-powered features. I'm especially interested in ad-tech, fintech, and AI workflow products."
  }
];

const AccordionComponent = () => {
  const classes = useStyles();

  return (
    <div className="accordion-container">
      <div className="accordion-sub-container">
        <div className={classes.root}>
          <h2 style={{ fontWeight: "normal", color: "#333" }}>
            People also ask
          </h2>
          {FAQ.map((item) => (
            <Accordion key={item.id}>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls={`${item.id}-content`}
                id={`${item.id}-header`}
              >
                <Typography className={classes.heading}>
                  {item.question}
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography>{item.answer}</Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AccordionComponent;