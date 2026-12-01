# 교대 오토마타

# 개요

**교대 오토마타(alternating automaton)** 는 다음 상태를 고를 때 "이 가운데 하나에서 받아들이면 된다" 와 "이 모두에서 받아들여야 한다" 를 섞어 쓸 수 있는 오토마타다. "요청이 올 때마다 언젠가 응답이 온다" 는 시제 논리의 요구를 비결정적 [Büchi 오토마타](buchi-automata.md)로 옮기면 상태 수가 식의 길이에 지수적으로 늘 수 있다. 교대 오토마타는 식의 부분식 하나를 상태 하나로 삼아 이런 요구를 식의 길이만큼의 상태로 적고, 비결정적 오토마타로 바꾸는 일은 그 뒤의 한 단계로 미룬다.

# 직관

글자는 그 시점에 참인 명제의 집합이고, 명제는 요청 $r$ 과 응답 $a$ 둘이다. 요구는 [선형 시제 논리](linear-temporal-logic.md)의 식 $\mathbf G(r\to\mathbf F a)$ 로, 모든 시점에서 $r$ 이 참이면 그때나 그 뒤에 $a$ 가 참이라는 뜻이다.

시점 $i$ 에서 이 식이 참이려면 두 가지가 함께 참이어야 한다. 시점 $i$ 에서 $r\to\mathbf Fa$ 가 참이고, 시점 $i+1$ 에서 다시 $\mathbf G(r\to\mathbf Fa)$ 가 참이어야 한다. 그래서 기계는 둘로 갈라져 두 요구를 각각 맡는다.

$\mathbf Fa$ 를 맡은 기계는 지금 글자에 $a$ 가 있으면 할 일을 마치고, 없으면 다음 시점에 다시 $\mathbf Fa$ 를 맡는다. 상태는 $q_G$ 와 $q_F$ 둘이면 된다. 처음 기계는 $q_G$ 에서 시작해 갈라짐을 되풀이하고, 응답이 영영 오지 않으면 $q_F$ 에 영원히 머무는 갈래가 생긴다.

그래서 "모든 갈래가 $q_G$ 를 무한히 자주 지나야 한다" 를 판정 조건으로 둔다. $q_G$ 에 영원히 머무는 갈래는 괜찮고 $q_F$ 에 영원히 머무는 갈래가 받아들여지지 않는다. 갈라진 기계들이 모두 받아들여야 한다는 것이 비결정적 오토마타의 "실행 하나만 받아들이면 된다" 와 다르다.

# 정의

## 양의 Boole 식

상태 집합 $Q$ 위의 **양의 Boole 식(positive Boolean formula)** 은 $Q$ 의 원소와 $\mathit{true}$, $\mathit{false}$ 에서 $\wedge$ 와 $\vee$ 만으로 만든 식이고, 그 전체를 $\mathcal B^{+}(Q)$ 로 쓴다. 집합 $P\subseteq Q$ 가 식 $\theta$ 를 **만족한다** 는 것은 $P$ 의 원소를 참으로, 나머지를 거짓으로 두면 $\theta$ 가 참이라는 뜻이다.

## 교대 Büchi 오토마타

**교대 Büchi 오토마타(alternating Büchi automaton)** 는 $\mathcal A=(Q,\Sigma,\delta,q_0,F)$ 다. $Q$ 는 유한 상태 집합, $\delta:Q\times\Sigma\to\mathcal B^{+}(Q)$ 는 전이 함수, $q_0$ 은 시작 상태, $F\subseteq Q$ 는 수용 상태 집합이다.

무한 문자열 $w$ 위의 **실행(run)** 은 꼭짓점마다 상태가 적힌 나무다. 뿌리에는 $q_0$ 이 적히고, 깊이 $i$ 의 꼭짓점에 $q$ 가 적혀 있으면 그 자식들에 적힌 상태의 집합이 $\delta(q,w_i)$ 를 만족한다. 모든 무한 가지가 $F$ 의 상태를 무한히 자주 지나면 실행이 받아들이는 실행이다.

직관 절의 기계는 $Q=\lbrace q_G,q_F\rbrace$, $F=\lbrace q_G\rbrace$ 이고 전이는 다음과 같다.

$$
\begin{aligned}
\delta(q_G,\sigma)&=\begin{cases}q_G\wedge q_F & r\in\sigma,\thinspace a\notin\sigma\cr q_G & \text{그 밖}\end{cases}\cr
\delta(q_F,\sigma)&=\begin{cases}\mathit{true} & a\in\sigma\cr q_F & a\notin\sigma\end{cases}
\end{aligned}
$$

$\delta(q,\sigma)$ 에 $\vee$ 만 쓰이면 비결정적 Büchi 오토마타이고, $\wedge$ 만 쓰이면 모든 갈래를 동시에 따라가는 **전체 오토마타(universal automaton)** 다.

# 성질

## 비결정적 오토마타로의 변환

상태가 $n$ 개인 교대 Büchi 오토마타는 상태가 $2^{O(n)}$ 개인 비결정적 Büchi 오토마타로 바꿀 수 있다.[^1] 비결정적 기계는 지금 살아 있는 갈래들의 상태 집합과, 마지막으로 모든 갈래가 $F$ 를 지난 뒤 아직 $F$ 를 지나지 않은 갈래들의 상태 집합을 함께 기억한다. 둘째 집합이 비는 순간마다 수용 상태를 지난 것으로 센다. 그래서 교대 Büchi 오토마타가 인식하는 언어는 ω-정규언어다.

## 여집합

$\delta(q,\sigma)$ 의 $\wedge$ 와 $\vee$, $\mathit{true}$ 와 $\mathit{false}$ 를 서로 바꾸고 판정 조건을 "모든 가지가 $F$ 를 유한 번만 지난다" 로 바꾸면 여집합을 인식하는 교대 오토마타가 나온다. 상태 수는 그대로다. 비결정적 Büchi 오토마타의 여집합 구성이 상태 수를 $2^{\Theta(n\log n)}$ 만큼 늘리는 것과 다르다.

## 선형 시제 논리의 번역

선형 시제 논리의 식 $\varphi$ 마다, 상태가 $\varphi$ 의 부분식과 그 부정이고 상태 수가 $O(\vert\varphi\vert)$ 인 교대 Büchi 오토마타가 $\varphi$ 를 만족하는 무한 문자열을 인식한다.[^2] 전이는 $\psi_1\mathbf U\psi_2$ 를 지금 $\psi_2$, 또는 지금 $\psi_1$ 이고 다음에 다시 $\psi_1\mathbf U\psi_2$ 로 펼치는 식을 그대로 옮긴다. 이것을 비결정적 오토마타로 바꾸면 Vardi–Wolper 번역의 지수 크기 Büchi 오토마타가 나온다.

## 유한 문자열과 나무

유한 문자열 위의 교대 오토마타는 정규언어만 인식하고, 상태가 $n$ 개이면 상태가 $2^{2^n}$ 개 이하인 결정적 오토마타로 바뀐다.[^3] 무한 나무 위에서 판정 조건을 패리티 조건으로 둔 교대 나무 오토마타는 [양상 μ 계산](modal-mu-calculus.md)의 식과 서로 번역된다.[^4] 식의 $\Diamond$ 가 "자식 가운데 하나", $\Box$ 가 "모든 자식" 이 되고, 최소·최대 고정점이 홀수·짝수 우선순위가 된다.

# 활용

- 선형 시제 논리의 모델 검사. 식을 교대 오토마타로, 그것을 비결정적 Büchi 오토마타로 바꾼 뒤 시스템과의 곱에서 공허성을 판정한다. 실제 도구가 중간 단계로 교대 오토마타나 그와 같은 펼침 규칙을 쓴다.
- 만족 가능성 판정. 양상 μ 계산이나 CTL*(computation tree logic star)의 식이 참일 수 있는지는 식을 교대 나무 오토마타로 바꾸고 공허성을 판정해 정한다.
- 계산 복잡도. 교대 오토마타는 [교대 Turing 기계](alternating-turing-machines.md)의 갈라짐을 유한 상태 기계에 쓴 것이다. 유한 문자열 위의 교대 오토마타가 받아들이는 문자열이 있는지의 판정은 다항 공간 완전이다.

[^1]: S. Miyano, T. Hayashi, "Alternating finite automata on ω-words", Theoretical Computer Science 32 (1984), 321–330.

[^2]: M. Y. Vardi, "An automata-theoretic approach to linear temporal logic", Logics for Concurrency, Lecture Notes in Computer Science 1043, Springer (1996), 238–266.

[^3]: A. K. Chandra, D. C. Kozen, L. J. Stockmeyer, "Alternation", Journal of the ACM 28 (1981), 114–133.

[^4]: E. A. Emerson, C. S. Jutla, "Tree automata, mu-calculus and determinacy", Proceedings of the 32nd IEEE Symposium on Foundations of Computer Science (1991), 368–377.

# 연관 문서

## 선수지식

- [선형 시제 논리](linear-temporal-logic.md)
- [교대 Turing 기계](alternating-turing-machines.md)

## 더 알아보기

아직 연결한 문서가 없다.

#computation #logic #complexity
