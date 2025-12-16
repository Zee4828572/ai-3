import React from 'react'

const page = () => {
  return (
    <div><figure className="bg-slate-100 rounded-xl p-8 dark:bg-slate-800">
  <img className="w-24 h-24 rounded-full mx-auto" src="/gul.jpg" alt="" width="384" height="512"/>
  <div className="pt-6 text-center space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
        "Asif Langrah Sahb hamein sakoon sey perha rhay hain beghair kesi tension k jo k sb sey positive baat hai"
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
        Gulezainab
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        From Bhawana
      </div>
    </figcaption>
  </div>
</figure></div>
  )
}

export default page