# 질의–통신 들어올림 정리

# 개요

**질의–통신 들어올림 정리(query-to-communication lifting theorem)** 는 비트마다 두 사람에게 나뉘어 숨겨진 입력에서 함수를 계산하는 통신 비용이, 비트를 하나씩 물어보는 계산의 최소 질의 수에 비트 하나를 알아내는 비용을 곱한 것과 같다는 정리다. Alice 가 번호를, Bob 이 비트 목록을 들고 있고 "Bob 의 목록에서 Alice 의 번호 칸" 이 입력 비트라면, 두 사람 모두 그 비트를 혼자서는 모른다.

이 정리에 따르면 이런 비트 여러 개로 정해지는 함수를 계산할 때, 비트를 하나씩 알아내는 대화보다 훨씬 적은 비트를 쓰는 대화는 없다. 그래서 통신 하한을 증명하는 문제가 질의 하한을 증명하는 쉬운 문제로 바뀐다.

# 직관

Alice 가 번호 $a\in\lbrace 1,2,3,4\rbrace$ 를, Bob 이 비트 넷 $y=(y_1,y_2,y_3,y_4)$ 를 받고, 숨겨진 비트는 $y_a$ 다. Alice 가 $a$ 를 2 비트로 보내고 Bob 이 $y_a$ 를 1 비트로 답하면 3 비트로 알아낸다.

이런 쌍을 세 벌 둔다. Alice 가 번호 $a\_1,a\_2,a\_3$ 을, Bob 이 비트 넷짜리 목록 $y^1,y^2,y^3$ 을 받고, 숨겨진 비트는 $z\_j=y^j\_{a\_j}$ 다. 이 세 비트의 다수결을 구한다. 비트를 하나씩 묻는 계산은 $z_1,z_2$ 를 묻고, 같으면 그 값을 내고, 다르면 $z_3$ 을 묻는다. 묻는 횟수는 많아야 $3$ 이고, 어떤 순서로 물어도 첫 두 답이 다르면 셋째를 물어야 하므로 $3$ 보다 줄일 수 없다.

이 계산을 대화로 옮기면 질문마다 3 비트를 써서 많아야 9 비트다. 그러나 번호의 범위가 $4$ 처럼 작으면 Bob 이 목록을 통째로 보내는 편이 나을 수도 있어서, 이 방식이 최선이라고 할 수 없다. 들어올림 정리는 번호의 범위 $m$ 을 칸의 수에 비해 충분히 크게 잡으면 이 방식이 상수배 안에서 최선임을 보인다.

# 정의

## 결정 나무 깊이

$f:\lbrace 0,1\rbrace^n\to\lbrace 0,1\rbrace$ 의 **결정 나무(decision tree)** 는 내부 정점마다 물을 칸 $i$ 가 붙고, 답 $z_i$ 에 따라 두 자식 가운데 하나로 가며, 잎에 출력이 붙은 이진 나무다. 모든 입력에서 $f(z)$ 를 내는 결정 나무의 최소 깊이를 $D^{\mathrm{dt}}(f)$ 로 쓴다. 직관 절의 다수결은 $D^{\mathrm{dt}}=3$ 이다.

## 색인 장치

$m$ 에 대해 **색인 장치(index gadget)** 는 다음 함수이고, $a$ 는 Alice 가, $y$ 는 Bob 이 갖는다.

$$
\mathrm{Ind}\_m:\lbrace 1,\dots,m\rbrace\times\lbrace 0,1\rbrace^m\to\lbrace 0,1\rbrace,\qquad\mathrm{Ind}\_m(a,y)=y_a
$$

## 합성

$f$ 와 장치 $g$ 의 합성 $f\circ g^n$ 은 Alice 가 $a_1,\dots,a_n$ 을, Bob 이 $y^1,\dots,y^n$ 을 받아 다음 값을 내는 함수다.

$$
(f\circ g^n)(a,y)=f\big(g(a_1,y^1),\dots,g(a_n,y^n)\big)
$$

그 [통신 복잡도](communication-complexity.md)의 결정적 비용을 $D^{\mathrm{cc}}(f\circ g^n)$ 으로 쓴다. 직관 절은 $f$ 가 다수결, $g=\mathrm{Ind}\_4$, $n=3$ 인 경우다.

# 성질

## 위쪽 부등식

모든 $f$ 와 $m$ 에 대해 다음이 성립한다.

$$
D^{\mathrm{cc}}(f\circ\mathrm{Ind}\_m^n)\le D^{\mathrm{dt}}(f)\big(\lceil\log_2 m\rceil+1\big)
$$

결정 나무가 칸 $i$ 를 물을 때마다 Alice 가 $a_i$ 를 보내고 Bob 이 $y^i_{a_i}$ 를 답한다.

## Göös–Pitassi–Watson 정리

상수 $C$ 가 있어 $m\ge n^C$ 이면 모든 $f$ 에 대해 다음이 성립한다[^2].

$$
D^{\mathrm{cc}}(f\circ\mathrm{Ind}\_m^n)=D^{\mathrm{dt}}(f)\cdot\Theta(\log m)
$$

증명은 대화를 따라가며 결정 나무를 만든다. 대화가 한 비트씩 오갈 때마다, 지금까지의 대화와 맞는 Alice 의 입력과 Bob 의 입력의 집합이 줄어든다. 어떤 칸에서 Alice 의 번호가 아직 여러 값에 고르게 퍼져 있으면 그 칸의 비트는 아직 정해지지 않은 것으로 본다. 남은 입력 집합이 한 칸의 비트를 사실상 정하려면 그 칸에 대해 $\Omega(\log m)$ 비트가 오가야 하고, 그때 결정 나무가 그 칸을 묻는다.

## 탐색 문제로의 들어올림

입력마다 옳은 답이 여럿일 수 있고 그 가운데 하나를 내면 되는 문제를 탐색 문제(search problem)라 한다. 활용 절의 Karchmer–Wigderson 게임이 그런 문제다. 같은 꼴의 정리는 탐색 문제에서도 성립한다[^1]. 결정 나무 깊이가 $d$ 인 탐색 문제를 합성한 통신 문제는 비용이 $\Omega(d\log m)$ 이다.

# 활용

- 단조 회로의 깊이 계층. [Karchmer–Wigderson 정리](karchmer-wigderson-theorem.md)로 단조 회로의 깊이는 단조 KW(Karchmer–Wigderson) 게임의 통신 비용과 같다. 탐색 문제의 들어올림을 쓰면, 깊이 $O(\log^{i+1}n)$ 의 단조 회로로는 계산하지만 깊이 $O(\log^i n)$ 의 단조 회로로는 계산하지 못하는 함수가 있음을 증명할 수 있다[^1].
- 통신 비용과 분할 수. 함수의 통신 행렬을 답이 한 가지로 정해지는 직사각형으로 나눌 때 필요한 최소 개수를 분할 수 $\chi$ 라 한다. 결정 나무의 깊이와 비모호 인증서 크기(unambiguous certificate complexity) 사이의 간격을 들어올리면, 결정적 통신 비용이 로그 인자를 빼고 $(\log\chi)^{1.5}$ 만큼 클 수 있다[^2].

[^1]: R. Raz, P. McKenzie, "Separation of the monotone NC hierarchy", Combinatorica 19 (1999), 403–435.
[^2]: M. Göös, T. Pitassi, T. Watson, "Deterministic communication vs. partition number", Proceedings of the 56th IEEE Symposium on Foundations of Computer Science (2015).

# 연관 문서

## 선수지식

- [통신 복잡도](communication-complexity.md)

## 더 알아보기

아직 연결한 문서가 없다.

#complexity #computation #combinatorics
