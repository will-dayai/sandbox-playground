import { z } from 'zod'
import _ from 'lodash'

const userSchema = z.object({
  name: z.string(),
  age: z.number().min(0),
})

type User = z.infer<typeof userSchema>

const users: User[] = [
  { name: 'Alice', age: 30 },
  { name: 'Bob', age: 25 },
]

const sorted = _.sortBy(users, 'age')
console.log(sorted)
