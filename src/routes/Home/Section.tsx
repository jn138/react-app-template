import React from "react"
import { Button } from "../../components/Button"

const HomepageSection: React.FC = (): React.ReactElement => {
  return (
    <div>
      <h1>Title</h1>
      <p className="mb-3">Hello World!</p>
      <Button
        onClick={() => console.log("Button clicked")}
        content="Click Me"
      />
    </div>
  )
}

export { HomepageSection }
