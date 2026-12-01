# 이마 위의 수 모형

# 개요

**이마 위의 수 모형(number-on-forehead model, NOF 모형)** 은 세 사람 이상이 함수의 값을 알아내는데, 각자 자기 입력만 못 보고 다른 사람의 입력은 모두 보는 [통신 복잡도](communication-complexity.md)의 모형이다. 세 사람의 이마에 $n$ 비트 문자열이 하나씩 적혀 있고 세 문자열이 모두 같은지 알고 싶다. 두 사람 사이의 동등 확인에는 $n+1$ 비트가 필요했지만, 여기서는 누구나 다른 두 사람의 문자열을 보므로 2 비트로 끝난다.

이 모형은 보는 정보가 겹친 사람들 사이의 대화 길이를 센다. 겹침이 많아 하한을 증명하기 어렵고, 증명된 하한은 회로의 하한과 Ramsey 형 조합론의 정리로 옮겨진다.

# 직관

세 사람의 이마에 $n$ 비트 문자열 $x_1,x_2,x_3$ 이 적혀 있다. 첫째 사람은 $x_2,x_3$ 을, 둘째 사람은 $x_1,x_3$ 을, 셋째 사람은 $x_1,x_2$ 를 본다. 세 문자열이 모두 같은지 알아내려 한다.

첫째 사람이 $x_2=x_3$ 인지를 1 비트로 말하고, 둘째 사람이 $x_1=x_3$ 인지를 1 비트로 말한다. 둘 다 그렇다면 $x_1=x_3=x_2$ 다. $n$ 과 상관없이 2 비트다.

두 사람의 동등 함수에서 $n$ 비트보다 적게 보내면 틀린다는 증명은, 같은 대화 기록이 나오는 입력의 모임이 직사각형 $A\times B$ 라는 것을 썼다. 여기서 둘 다 "그렇다" 를 말하는 입력의 모임은 $\lbrace x_2=x_3\rbrace$ 와 $\lbrace x_1=x_3\rbrace$ 의 교집합이다. 앞의 집합은 $x_1$ 과 상관없이 정해지고 뒤의 집합은 $x_2$ 와 상관없이 정해진다. 이런 집합의 교집합은 대각선 $\lbrace x_1=x_2=x_3\rbrace$ 처럼 직사각형이 아닌 모양을 만들 수 있으므로, 두 사람 모형의 하한 논법이 그대로 옮겨지지 않는다.

# 정의

## 규칙과 비용

$k$ 명의 참가자가 있고 입력은 $(x_1,\dots,x_k)\in X_1\times\cdots\times X_k$ 다. 참가자 $i$ 는 $x_i$ 를 뺀 나머지 $x\_{-i}=(x_1,\dots,x\_{i-1},x\_{i+1},\dots,x_k)$ 를 본다. **이마 위의 수 규칙(number-on-forehead protocol)** 은 내부 정점마다 말할 참가자 $i$ 와 $x\_{-i}$ 및 지금까지의 기록의 함수인 비트가 붙은 이진 나무다. 잎에는 출력이 붙는다.

모든 입력에서 $f$ 의 값을 출력하는 규칙의 최소 깊이를 $D_k(f)$ 로 쓴다. 직관 절의 동등 함수는 $D_3\le 2$ 다. 모든 참가자가 $x_1$ 을 아는 둘째 참가자에게서 $x_1$ 을 받으면 첫째 참가자가 값을 계산하므로, $X_1$ 이 $n$ 비트 문자열이면 $D_k(f)\le n+1$ 이다.

## 원통 교집합

집합 $C\subseteq X_1\times\cdots\times X_k$ 에 속하는지가 $x_i$ 와 상관없이 $x\_{-i}$ 만으로 정해지면 $C$ 를 **$i$ 방향 원통(cylinder in the $i$-th direction)** 이라 한다. 각 방향의 원통 $C_1,\dots,C_k$ 의 교집합 $C_1\cap\cdots\cap C_k$ 를 **원통 교집합(cylinder intersection)** 이라 한다. $k=2$ 이면 원통 교집합은 조합적 직사각형이다.

직관 절에서 $\lbrace x_2=x_3\rbrace$ 는 1 방향 원통이고 $\lbrace x_1=x_3\rbrace$ 는 2 방향 원통이며, 대각선은 이 둘과 전체 집합(3 방향 원통)의 원통 교집합이다.

## 일반화 내적

$x_1,\dots,x_k\in\lbrace 0,1\rbrace^n$ 에 대해, $k$ 개 문자열이 모두 $1$ 인 자리의 개수의 홀짝을 **일반화 내적(generalized inner product, GIP)** 이라 한다.

$$
\mathrm{GIP}\_{k,n}(x_1,\dots,x_k)=\sum\_{j=1}^{n}\prod\_{i=1}^{k}x\_{i,j}\bmod 2
$$

$k=2$ 이면 두 벡터의 $\mathbb F_2$ 내적이다.

# 성질

## 원통 교집합 분할

비용 $c$ 인 규칙은 입력 전체를 $f$ 가 상수인 원통 교집합 $2^c$ 개 이하로 나눈다.

증명의 요지. 나무의 정점에 이르는 입력의 모임이 원통 교집합임을 깊이에 대한 귀납으로 보인다. 참가자 $i$ 가 말하는 정점에서 보낸 비트는 $x\_{-i}$ 와 기록의 함수이므로, 비트 값에 따라 가른 두 조각은 각각 $i$ 방향 원통과의 교집합이다. 잎은 $2^c$ 개 이하이고 잎마다 출력이 하나다.

## 일반화 내적의 하한

Babai, Nisan, Szegedy 는 $\mathrm{GIP}\_{k,n}$ 의 결정적 비용과 무작위 비용이 모두 $\Omega(n/4^k)$ 임을 증명했다[^2]. 증명은 원통 교집합 위에서 $(-1)^{\mathrm{GIP}}$ 의 합이 작다는 것을 보인다. [Cauchy–Schwarz 부등식](cauchy-schwarz.md)을 $k$ 번 써서 원통을 한 방향씩 없애면, 그 합이 [Gowers 균등 노름](gowers-norms.md)과 같은 꼴의 정육면체 평균으로 눌린다.

참가자가 늘면 비용이 줄어든다. Grolmusz 는 $O(kn/2^k)$ 비트 규칙을 주었다[^3]. 그래서 $k$ 가 $\log_2 n$ 보다 크면 하한도 상한도 $n$ 보다 훨씬 작아진다.

## 정확히 N 문제와 모서리

세 참가자가 $0$ 이상 $N$ 이하의 정수 $x_1,x_2,x_3$ 을 갖고 $x_1+x_2+x_3=N$ 인지 판정하는 문제를 정확히 N 문제(exactly-N problem)라 한다. Chandra, Furst, Lipton 은 이 문제의 비용의 상한과 하한이, 격자 $\lbrace 0,\dots,N\rbrace^2$ 의 점을 색칠해 같은 색의 모서리 $(a,b),(a+d,b),(a,b+d)$ 가 없게 하는 데 필요한 색의 수의 로그로 정해진다는 것을 보였다[^1]. 이 대응으로 비용은 $N$ 이 커지면 무한히 커지고, Behrend 의 3 항 등차수열 없는 집합으로 만든 색칠에서 상한 $O(\sqrt{\log N})$ 이 나온다[^1].

# 활용

- 회로 하한. 깊이가 상수이고 크기가 다항식이며 법 $m$ 의 계수 게이트를 쓰는 [불 회로](boolean-circuits.md)의 함수는, 이 회로를 깊이 2 의 대칭 게이트 회로로 바꾼 뒤 다항 로그 명의 참가자가 다항 로그 비트로 계산한다[^4]. 그래서 그 범위의 참가자 수에서 큰 하한을 갖는 명시적 함수는 그런 회로로 계산되지 않는다.
- 로그 공간 의사난수 생성기와 시간–공간 교환. Babai, Nisan, Szegedy 는 일반화 내적의 하한으로 이 둘을 얻었다[^2].
- 가산 조합론. 정확히 N 문제의 하한과 [Szemerédi 정리](szemeredi-theorem.md)의 다차원 판본으로서 모서리에 관한 Ajtai–Szemerédi 정리(corners theorem)가 같은 내용이고, 상한은 등차수열 없는 큰 집합의 구성과 같은 내용이다.

[^1]: A. K. Chandra, M. L. Furst, R. J. Lipton, "Multi-party protocols", *Proceedings of the 15th ACM Symposium on Theory of Computing* (1983), 94–99.
[^2]: L. Babai, N. Nisan, M. Szegedy, "Multiparty protocols, pseudorandom generators for logspace, and time-space trade-offs", *Journal of Computer and System Sciences* 45 (1992), 204–232.
[^3]: V. Grolmusz, "The BNS lower bound for multi-party protocols is nearly optimal", *Information and Computation* 112 (1994), 51–54.
[^4]: J. Håstad, M. Goldmann, "On the power of small-depth threshold circuits", *Computational Complexity* 1 (1991), 113–129.

# 연관 문서

## 선수지식

- [통신 복잡도](communication-complexity.md)

## 더 알아보기

아직 연결한 문서가 없다.

#complexity #computation #combinatorics
