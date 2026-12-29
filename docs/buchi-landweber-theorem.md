# Büchi–Landweber 정리

# 개요

**Büchi–Landweber 정리(Büchi–Landweber theorem)** 는 환경이 매 시점 입력을 내고 프로그램이 그때마다 출력을 내는 무한한 주고받기에서, 지켜야 할 요구가 [Büchi 오토마타](buchi-automata.md)로 적히면 요구를 지키는 프로그램이 있는지 판정할 수 있고 있으면 유한 상태 기계로 만들 수 있다는 정리다. 요청이 들어오면 언젠가 응답하되 응답을 두 번 연달아 내지 않는 중재기를 만들 때, 환경이 요청을 어떻게 보내든 이 요구를 지키는 프로그램이 있는지를 묻는다. 이 정리는 요구를 결정적 오토마타로 바꾸고 그 오토마타의 상태 위에서 패리티 게임을 풀어, 이기는 전략을 그대로 프로그램으로 읽어 낸다.

# 직관

매 시점 $i$ 에 환경이 요청 비트 $x_i$ 를 내고, 프로그램은 $x_0,\dots,x_i$ 를 본 뒤 응답 비트 $y_i$ 를 낸다. 요구는 두 가지다. $x_i=1$ 인 모든 $i$ 에서 $j\ge i$ 이고 $y_j=1$ 인 $j$ 가 있어야 하고, $y_i=y_{i+1}=1$ 인 $i$ 가 없어야 한다.

지금 입력만 보고 출력을 정하는 프로그램은 이 요구를 지키지 못한다. $x_i=1$ 일 때 $y_i=1$ 로 답하면 환경이 요청을 두 번 연달아 보내 응답이 두 번 연달아 나온다. $x_i=1$ 일 때 $y_i=0$ 으로 답하면 환경이 언제나 $1$ 을 보내 응답이 한 번도 나오지 않는다.

기억 두 비트를 쓰면 지킬 수 있다. 하나는 아직 응답하지 않은 요청이 있는지, 다른 하나는 직전 출력이 $1$ 인지를 적는다. 밀린 요청이 있거나 지금 요청이 들어왔고 직전 출력이 $0$ 이면 $1$ 을, 아니면 $0$ 을 낸다. 응답은 연달아 나오지 않고, 직전 출력이 $1$ 이어서 미룬 요청은 다음 시점에 응답된다.

요구가 복잡해지면 기억에 무엇을 적어야 하는지 손으로 찾기 어렵다. Büchi–Landweber 정리는 요구를 읽는 결정적 오토마타의 상태를 기억으로 쓰면 충분하고, 그 위에서 이기는 규칙을 계산할 수 있다고 말한다.

# 정의

## Church 게임

입력 알파벳 $\Sigma_I$, 출력 알파벳 $\Sigma_O$, 그리고 $\Sigma_I\times\Sigma_O$ 위의 Büchi 오토마타가 인식하는 언어 $L$ 이 주어진다. **Church 게임(Church game)** 에서는 매 시점 $i$ 에 환경이 $x_i\in\Sigma_I$ 를, 이어서 프로그램이 $y_i\in\Sigma_O$ 를 낸다. 무한열 $(x_0,y_0)(x_1,y_1)\cdots$ 이 $L$ 에 속하면 프로그램이, 아니면 환경이 이긴다.

프로그램의 **전략(strategy)** 은 $x_0\cdots x_i$ 마다 $y_i$ 를 정하는 함수 $f:\Sigma_I^{+}\to\Sigma_O$ 이고, 환경의 전략은 $y_0\cdots y_{i-1}$ 마다 $x_i$ 를 정하는 함수다. 상대가 어떻게 두든 이기게 하는 전략을 **필승 전략(winning strategy)** 이라 한다.

직관 절에서 $\Sigma_I=\Sigma_O=\lbrace 0,1\rbrace$ 이고, $L$ 은 두 요구를 모두 만족하는 열 전체다.

## 유한 상태 전략

**유한 상태 전략(finite-state strategy)** 은 유한한 기억 집합 $M$, 처음 기억 $m_0$, 기억 갱신 함수 $u:M\times\Sigma_I\to M$, 출력 함수 $o:M\times\Sigma_I\to\Sigma_O$ 로 정해진다. 시점 $i$ 에서 기억 $m_i$ 와 입력 $x_i$ 를 받아 $y_i=o(m_i,x_i)$ 를 내고 $m_{i+1}=u(m_i,x_i)$ 로 넘어간다.

직관 절의 전략은 $M=\lbrace 0,1\rbrace\times\lbrace 0,1\rbrace$ 이고 기억 $(p,\ell)$ 의 $p$ 는 밀린 요청, $\ell$ 은 직전 출력이다. 출력 $o((p,\ell),x)$ 는 $\ell=0$ 이고 $p$ 와 $x$ 가운데 하나 이상이 $1$ 이면 $1$, 아니면 $0$ 이다. 갱신은 출력이 $y$ 일 때 $\ell$ 을 $y$ 로 바꾸고, $p$ 를 $p$ 와 $x$ 가운데 하나 이상이 $1$ 이면서 $y=0$ 인지로 바꾼다.

# 성질

## Büchi–Landweber 정리

Büchi 오토마타가 인식하는 $L$ 로 정한 Church 게임에서는 다음이 성립한다.[^1]

- 프로그램과 환경 가운데 정확히 한쪽에 필승 전략이 있다.
- 어느 쪽에 필승 전략이 있는지 판정할 수 있다.
- 필승 전략이 있는 쪽은 유한 상태 필승 전략을 가지고, 그 전략을 계산할 수 있다.

## 증명의 요지

[McNaughton 정리](mcnaughton-theorem.md)와 그 문서의 결정적 패리티 오토마타 변환에 따라, $L$ 을 인식하는 Büchi 오토마타를 같은 언어를 인식하는 결정적 패리티 오토마타 $\mathcal D=(Q,\Sigma_I\times\Sigma_O,\delta,q_0,\Omega)$ 로 바꾼다. $\Omega:Q\to\mathbb N$ 은 우선순위 함수이고, 실행에 무한히 자주 나오는 상태의 우선순위 가운데 가장 큰 것이 짝수이면 받아들인다. 결정적 Büchi 오토마타로는 바꿀 수 없는 언어가 있으므로 Büchi 의 수락 조건(acceptance condition) 대신 이 홀짝 조건을 쓴다.

[패리티 게임](parity-games.md)을 다음과 같이 만든다. 프로그램은 0번, 환경은 1번 사람이다. 환경의 칸은 $q\in Q$ 이고 $x$ 를 골라 칸 $(q,x)$ 로 간다. 프로그램의 칸은 $(q,x)$ 이고 $y$ 를 골라 칸 $\delta(q,(x,y))$ 로 간다. 칸 $q$ 의 우선순위는 $\Omega(q)$ 이고, 칸 $(q,x)$ 에는 우선순위 $0$ 을 준다. 판의 승패는 무한히 자주 나온 가장 큰 우선순위로 정해지고 판은 칸 $q$ 를 무한히 자주 지나므로, 이 $0$ 은 승패를 바꾸지 않는다.

이 게임의 판은 Church 게임의 판에 대한 $\mathcal D$ 의 실행과 같으므로, 칸 $q_0$ 에서 0번이 이기는 것과 프로그램이 Church 게임을 이기는 것이 동치다. 패리티 게임의 위치 결정성에 따라 이긴 쪽은 칸만 보고 다음 칸을 고르는 전략을 가진다. 위치 전략이 칸 $(q,x)$ 에서 고르는 $y$ 를 $o(q,x)$ 로 적으면, 프로그램의 위치 전략은 기억 $M=Q$, 처음 기억 $m_0=q_0$, 기억 갱신 $u(q,x)=\delta(q,(x,o(q,x)))$, 출력 $o$ 인 유한 상태 전략이다.

## 판정의 비용

요구를 [선형 시제 논리](linear-temporal-logic.md)의 식 $\varphi$ 로 주면, 필승 전략이 있는지의 판정은 $\vert\varphi\vert$ 에 대해 이중 지수 시간에 풀리고 이 판정 문제는 이중 지수 시간 완전이다.[^2] 식에서 Büchi 오토마타로 갈 때 한 번, 결정적 오토마타로 갈 때 한 번 크기가 지수적으로 커진다.

# 활용

- 반응형 시스템의 합성. 중재기, 통신 규약의 제어부처럼 입력에 끝없이 반응하는 회로를 요구에서 직접 만든다. 정리의 증명이 그대로 합성 절차다.
- GR(1)(generalized reactivity of rank 1) 요구의 합성. "환경이 가정 $A_1,\dots,A_m$ 을 무한히 자주 만족하면 프로그램은 보장 $G_1,\dots,G_n$ 을 무한히 자주 만족한다" 꼴의 요구는 게임 그래프 크기의 다항 시간에 푼다.[^3] 로봇 경로 계획과 하드웨어 제어부의 합성이 이 꼴을 쓴다.
- 나무 오토마타를 쓰는 다른 증명. 프로그램 전략 전체를 입력 열을 꼭짓점으로 하는 나무로 보면, [Rabin 나무 정리](rabin-tree-theorem.md)의 공허성 판정으로도 같은 결과가 나온다.

[^1]: J. R. Büchi, L. H. Landweber, "Solving sequential conditions by finite-state strategies", Transactions of the American Mathematical Society 138 (1969), 295–311.

[^2]: A. Pnueli, R. Rosner, "On the synthesis of a reactive module", Proceedings of the 16th ACM Symposium on Principles of Programming Languages (1989), 179–190.

[^3]: N. Piterman, A. Pnueli, Y. Sa'ar, "Synthesis of reactive(1) designs", Verification, Model Checking, and Abstract Interpretation, Lecture Notes in Computer Science 3855, Springer (2006), 364–380.

# 연관 문서

## 선수지식

- [McNaughton 정리](mcnaughton-theorem.md)
- [패리티 게임](parity-games.md)

## 더 알아보기

아직 연결한 문서가 없다.

#computation #logic
