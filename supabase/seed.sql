insert into public.questions (id, category, text) values
  ('q1', 'Values', 'How do you recharge after a hard week?'),
  ('q2', 'Values', 'What does a committed relationship look like to you?'),
  ('q3', 'Communication', 'How do you prefer to handle conflict?'),
  ('q4', 'Communication', 'How often do you like to check in with a partner?'),
  ('q5', 'Lifestyle', 'What does your ideal weekend look like?'),
  ('q6', 'Lifestyle', 'How important is physical activity to you?'),
  ('q7', 'Future', 'Do you want children?'),
  ('q8', 'Future', 'Where do you see yourself living in five years?'),
  ('q9', 'Background', 'How do you want a partner to engage with your culture?'),
  ('q10', 'Background', 'What is one tradition you want to keep?')
on conflict (id) do nothing;