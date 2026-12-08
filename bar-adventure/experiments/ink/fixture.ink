VAR self_determination = 50
VAR commercial_orientation = 50
VAR cash = 10000
VAR inventory = 10
VAR callback = false
VAR notebook = false
-> start
=== function fm(v, p) ===
{p >= 0:
  ~ return v + FLOOR((100-v)*p/100.0)
- else:
  ~ return v - FLOOR(v*(-p)/100.0)
}
=== start ===
N0
* [Use existing channel]
  ~ self_determination = fm(self_determination,-20)
  ~ cash -= 2000
  -> middle
* [Use independent channel]
  ~ self_determination = fm(self_determination,20)
  ~ cash -= 1000
  ~ callback = true
  -> middle
=== middle ===
N1
* [Use own design]
  ~ commercial_orientation = fm(commercial_orientation,-20)
  ~ cash += 3000
  ~ inventory -= 2
  -> report
* [Use customer request]
  ~ commercial_orientation = fm(commercial_orientation,20)
  ~ cash += 2000
  ~ inventory -= 1
  -> report
=== report ===
~ notebook = true
N2
{callback: Independent channel callback.}
Notebook unlocked. Unit cost: {1200 / 6} cents.
State: {self_determination}, {commercial_orientation}, {cash}, {inventory}
{self_determination < 50:
  {commercial_orientation < 50: -> neighborhood}
  -> insider
- else:
  {commercial_orientation < 50: -> publican}
  -> trailblazer
}
=== neighborhood ===
Neighborhood Institution
-> END
=== insider ===
Industry Insider
-> END
=== publican ===
Independent Publican
-> END
=== trailblazer ===
Trailblazer
-> END
