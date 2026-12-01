# 스타 없는 언어

# 개요

**스타 없는 언어(star-free language)** 는 글자 하나짜리 언어에서 시작해 합집합, 이어 붙이기, 여집합만으로 만든 언어다. $ab$ 가 들어 있는 문자열 전체는 이렇게 만들어지지만, $a$ 만으로 된 길이 짝수인 문자열 전체 $(aa)^\ast$ 는 그렇지 않다. 어떤 정규언어가 스타 없이 적히는지는 식을 하나씩 시험해서는 알 수 없고, Schützenberger 정리가 최소 오토마타에서 계산한 유한 모노이드에 되풀이되는 주기가 있는지로 이것을 판정한다.

# 직관

[유한 오토마타](finite-automata.md)의 정규 표현식은 Kleene 스타로 되풀이를 적는다. 그런데 $\Sigma^\ast$ 는 공집합의 여집합이므로, 여집합을 쓰면 스타 없이도 $\Sigma^\ast ab\Sigma^\ast$ 처럼 "어딘가에 $ab$ 가 있다" 를 적을 수 있다. 여집합이 스타를 얼마나 대신하는지가 문제다.

$(aa)^\ast$ 를 인식하는 최소 DFA(deterministic finite automaton)는 상태가 둘이고 $a$ 를 읽을 때마다 상태를 맞바꾼다. $a$ 를 $n$ 번 읽은 효과는 $n$ 이 짝수면 그대로, 홀수면 맞바꿈이므로, $n$ 을 아무리 키워도 $a^n$ 과 $a^{n+1}$ 의 효과가 같아지지 않는다.

$\Sigma^\ast ab\Sigma^\ast$ 의 최소 DFA 는 상태 $s_0$(아직 못 찾음), $s_1$(방금 $a$ 를 읽음), $s_2$(찾음)를 갖는다. $ba$ 를 읽은 효과는 $s_0\mapsto s_1$, $s_1\mapsto s_2$, $s_2\mapsto s_2$ 이고, $ba$ 를 두 번 읽으면 어느 상태에서나 $s_2$ 로 간다. 세 번 읽어도 $s_2$ 이므로 $(ba)^2$ 와 $(ba)^3$ 의 효과가 같다.

두 언어의 차이는 같은 낱말을 되풀이해 읽은 효과가 언젠가 멈추는지에 있다. $(aa)^\ast$ 는 홀짝을 세느라 영원히 번갈아 가고, $\Sigma^\ast ab\Sigma^\ast$ 는 몇 번 뒤에 멈춘다. Schützenberger 정리는 이 멈춤이 스타 없이 적히는 것과 같다고 말한다.

# 정의

## 스타 없는 언어

알파벳 $\Sigma$ 위의 **스타 없는 언어** 의 모임은 $\emptyset$ 과 각 $a\in\Sigma$ 의 $\lbrace a\rbrace$ 를 포함하고, 합집합 $L_1\cup L_2$, 이어 붙이기 $L_1L_2$, 여집합 $\Sigma^\ast\setminus L$ 에 대해 닫힌 가장 작은 모임이다. $\Sigma^\ast$ 는 $\emptyset$ 의 여집합이고 $\lbrace\varepsilon\rbrace$ 은 $\Sigma^\ast$ 에서 $\bigcup_{a\in\Sigma}\Sigma^\ast a\Sigma^\ast$ 를 뺀 것이므로 둘 다 스타 없는 언어다. 직관 절의 $\Sigma^\ast ab\Sigma^\ast$ 는 $\Sigma^\ast$, $\lbrace a\rbrace$, $\lbrace b\rbrace$, $\Sigma^\ast$ 를 이어 붙인 것이다.

## 전이 모노이드

**모노이드(monoid)** 는 결합법칙을 만족하는 이항연산과 그 연산의 항등원을 갖춘 집합이다. DFA $M=(Q,\Sigma,\delta,q_0,F)$ 에서 낱말 $w$ 마다 함수 $f_w:Q\to Q$, $f_w(q)=\hat\delta(q,w)$ 를 둔다. $f_{uv}$ 는 $f_u$ 다음에 $f_v$ 를 적용한 것이므로 $\lbrace f_w : w\in\Sigma^\ast\rbrace$ 은 합성에 대해 모노이드이고, 이것을 $M$ 의 **전이 모노이드(transition monoid)** 라 한다.

언어 $L$ 의 최소 DFA 의 전이 모노이드를 $L$ 의 **문법 모노이드(syntactic monoid)** 라 한다. $(aa)^\ast$ 의 문법 모노이드는 항등 함수와 맞바꿈 두 원소이고, 맞바꿈을 두 번 하면 항등이다. $\Sigma^\ast ab\Sigma^\ast$ 의 문법 모노이드는 $f_\varepsilon$, $f_a$, $f_b$, $f_{ab}$, $f_{ba}$ 다섯 원소이고, $f_{ab}$ 는 모든 상태를 $s_2$ 로 보내며 $f_{ba}f_{ba}=f_{ab}$ 이다.

## 비주기 모노이드

유한 모노이드 $S$ 가 **비주기적(aperiodic)** 이라는 것은 자연수 $n$ 이 있어 모든 $x\in S$ 에서 $x^n=x^{n+1}$ 이라는 뜻이다. $\Sigma^\ast ab\Sigma^\ast$ 의 문법 모노이드는 $n=2$ 로 비주기적이다. $(aa)^\ast$ 의 문법 모노이드에서는 맞바꿈 $t$ 의 거듭제곱이 $t,\mathrm{id},t,\mathrm{id},\dots$ 로 번갈아 가므로 비주기적이 아니다.

# 성질

## Schützenberger 정리

정규언어 $L$ 에 대해 다음 둘은 동치다.[^1]

1. $L$ 은 스타 없는 언어다.
2. $L$ 의 문법 모노이드는 비주기적이다.

1 에서 2 로는 스타 없는 식의 구성에 대한 귀납이다. 글자 하나짜리 언어와 $\emptyset$ 의 문법 모노이드는 비주기적이고, 여집합의 문법 모노이드는 원래 것과 같고, 합집합의 문법 모노이드는 두 모노이드의 곱의 부분 모노이드의 상이므로 비주기성이 남는다. 이어 붙이기에서 $x^n=x^{n+1}$ 이 유지됨을 보이는 것이 증명의 중심이다. 2 에서 1 로는 모노이드의 크기에 대한 귀납으로, 원소마다 그 원소로 가는 낱말 전체를 스타 없는 식으로 적는다.

## 판정 가능성

정규언어가 스타 없는지는 결정 가능하다. 최소 DFA 를 만들고, 그 전이 모노이드의 원소를 모두 나열해 각 원소 $x$ 에서 $x^{\vert S\vert}=x^{\vert S\vert+1}$ 인지 확인한다. 유한 모노이드에서는 $x^n=x^{n+1}$ 이 어떤 $n$ 에서 성립하면 $n=\vert S\vert$ 에서도 성립하기 때문이다.

## 동치인 기술

비주기적이라는 조건은 모노이드가 원소 둘 이상의 군을 부분집합으로 포함하지 않는다는 것과 동치다. $(aa)^\ast$ 의 문법 모노이드는 그 자체가 원소 둘의 군이다. 또 스타 없는 언어는 [1차 논리](first-order-logic.md)의 문장으로 정의되는 언어와 같고(McNaughton–Papert 정리),[^2] 이것은 [Büchi–Elgot–Trakhtenbrot 정리](buchi-elgot-trakhtenbrot-theorem.md)에서 집합 한정사를 뺀 판본이다.

1차 문장 쪽에서 비주기성은 [Ehrenfeucht–Fraïssé 게임](ehrenfeucht-fraisse-games.md)으로 보인다. 한정사 깊이가 $k$ 인 문장은 $n\ge 2^k$ 일 때 $uw^nv$ 와 $uw^{n+1}v$ 를 가르지 못하므로, 그 문장이 정의하는 언어의 문법 모노이드에서 $w^n=w^{n+1}$ 이다.

# 활용

- [선형 시제 논리](linear-temporal-logic.md)(linear temporal logic, LTL). Kamp 정리(Kamp's theorem)에 따라 LTL 은 문자열 위의 1차 논리와 표현력이 같으므로, LTL 로 적히는 성질은 정확히 스타 없는 언어다.[^3] 모델 검사에서 명세가 LTL 로 적히는지를 문법 모노이드의 비주기성으로 판정한다.
- 대수적 언어 이론. Eilenberg 대응은 언어의 모임과 유한 모노이드의 모임을 짝짓고, Schützenberger 정리는 그 대응의 첫 예다. 비주기 모노이드 대신 다른 모노이드의 모임을 쓰면 국소적으로 판정되는 언어 같은 다른 언어 모임의 판정 기준이 나온다.[^4]
- 회로 복잡도. 비주기 모노이드의 곱 계산은 깊이가 상수이고 크기가 다항인 Boole 회로로 계산되고, 원소가 둘 이상인 군을 포함하는 모노이드는 어떤 소수 $p$ 로 나눈 나머지를 세는 계산을 포함하므로 그렇지 않다.

[^1]: M. P. Schützenberger, "On finite monoids having only trivial subgroups", Information and Control 8 (1965), 190–194.

[^2]: R. McNaughton, S. Papert, *Counter-Free Automata*, MIT Press (1971).

[^3]: J. A. W. Kamp, *Tense Logic and the Theory of Linear Order*, PhD thesis, University of California, Los Angeles (1968).

[^4]: S. Eilenberg, *Automata, Languages, and Machines*, Volume B, Academic Press (1976).

# 연관 문서

## 선수지식

- [Büchi–Elgot–Trakhtenbrot 정리](buchi-elgot-trakhtenbrot-theorem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#computation #logic #algebra
