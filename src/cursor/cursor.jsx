import AnimatedCursor from "react-animated-cursor";
<AnimatedCursor
          innerSize={8}
          outerSize={35}
          innerScale={1}
          outerScale={2}
          outerAlpha={0}
          showSystemCursor={true}
          hasBlendMode={true}
          outerStyle={{
            border: '3px solid white'
          }}
          innerStyle={{
            backgroundColor: "white"
          }}
          clickables={["a","button","select","input",".link"]}
        />