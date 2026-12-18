# 가해군

# 개요

**가해군(solvable group)** 은 곱하는 순서를 바꿔도 되는 군들을 여러 층 쌓아 만들 수 있는 군이다. 이차방정식은 제곱근 하나로, 삼차와 [사차방정식](quartic-equation.md)은 제곱근과 세제곱근을 몇 번 겹쳐 쓰는 공식으로 풀린다. 근들을 서로 바꾸는 대칭의 군이 이런 층으로 쪼개질 때만 거듭제곱근을 차례로 써서 근을 적을 수 있다. 가해군은 이 쪼갬을 군의 조건으로 적어, 다섯 근을 모두 바꾸는 [대칭군](symmetric-groups.md)이 가해군이 아니므로 오차방정식의 일반 근의 공식이 없다는 것을 보인다.

# 직관

$2$ 차, $3$ 차, $4$ 차 방정식에는 근의 공식이 있고 $5$ 차에는 없다. $4$ 와 $5$ 사이에서 무엇이 갈리는지를 군에서 읽는다. 근호로 푼다는 것은 계수에서 출발해 어떤 수의 $n$ 제곱근을 하나씩 추가하는 것이고, 한 층을 올릴 때마다 남은 대칭이 줄며 그 층에서 줄어드는 몫은 순환군이므로 가환이다. 그러므로 근호로 풀리는 방정식의 [Galois 군](galois-theory.md)에는 가환인 몫을 차례로 떼어 자명군까지 내려가는 부분군의 사슬이 있어야 하고, $4$ 차에서는 $S_4$ 의 정규부분군 $A_4$ 를 떼면 몫이 $\mathbb Z/2$ 이고 $A_4$ 안의 Klein 군 $V_4$ 를 떼면 몫이 $\mathbb Z/3$ 이며 $V_4$ 자신이 가환이다. 그래서 $4$ 차에는 다음 사슬이 있다.

$$
S_4\thinspace\rhd\thinspace A_4\thinspace\rhd\thinspace V_4\thinspace\rhd\thinspace 1
$$

세 몫 $\mathbb Z/2$ , $\mathbb Z/3$ , $V_4$ 가 모두 가환이므로 층이 셋인 근호 풀이가 나온다. $5$ 차에서 같은 일을 하면 $S_5\rhd A_5$ 까지는 가는데, $A_5$ 의 정규부분군은 자기 자신과 자명군뿐이고 $A_5$ 는 가환이 아니다. 사슬을 더 내려갈 수 없으므로 가환인 몫으로 쪼개는 일이 여기서 멈춘다. 이 성질을 갖지 않는 군이 가해군이 아닌 군이다.

# 정의

## 유도열

군 $G$ 의 원소 $x,y$ 에 대해 $[x,y]=x^{-1}y^{-1}xy$ 를 **교환자(commutator)** 라 하고, 교환자 전체가 생성하는 부분군 $[G,G]$ 를 **유도부분군(derived subgroup)** 이라 한다. $x$ 와 $y$ 가 가환이면 $[x,y]=1$ 이므로, 가환군의 유도부분군은 자명군이다.

$G^{(0)}=G$ 에서 시작해 $G^{(k+1)}=[G^{(k)},G^{(k)}]$ 로 정한 사슬을 **유도열(derived series)** 이라 한다. 어떤 $n$ 에서 $G^{(n)}=1$ 이면 $G$ 를 **가해군(solvable group)** 이라 하고, 그런 $n$ 가운데 가장 작은 것을 **유도길이(derived length)** 라 한다.

$S_3$ 에서 교환자는 전부 짝순열이고 $[(12),(13)]$ 이 $3$ 순환이므로 $[S_3,S_3]=A_3$ 이다. $A_3$ 은 가환이어서 $[A_3,A_3]=1$ 이다. 그래서 $S_3$ 은 유도길이 $2$ 인 가해군이다.

## 멱영군

$\gamma_1(G)=G$ 에서 시작해 $\gamma_{k+1}(G)=[\gamma_k(G),G]$ 로 정한 사슬을 **하강 중심열(lower central series)** 이라 한다. 어떤 $c$ 에서 $\gamma_{c+1}(G)=1$ 이면 $G$ 를 **멱영군(nilpotent group)** 이라 하고, 그런 $c$ 가운데 가장 작은 것을 **멱영류(nilpotency class)** 라 한다.

$S_3$ 에서 $\gamma_2=A_3$ 이고, $(123)$ 과 $(12)$ 의 교환자가 $3$ 순환이므로 $\gamma_3=[A_3,S_3]=A_3$ 이다. 사슬이 $A_3$ 에서 멈추므로 $S_3$ 은 멱영군이 아니다.

# 성질

## 유도부분군과 가환 몫

$[G,G]$ 는 $G$ 의 정규부분군이고, 몫 $G/[G,G]$ 는 $G$ 의 가환인 몫 가운데 가장 큰 것이다. $N$ 이 정규부분군일 때 $G/N$ 이 가환인 것과 $[G,G]\le N$ 인 것이 동치다.

## 정규열 판정

$G$ 가 가해군일 필요충분조건은 몫이 전부 가환인 다음 정규열이 있는 것이다.

$$
G=G_0\ \rhd\ G_1\ \rhd\ \dots\ \rhd\ G_n=1
$$

유도열이 그런 열이므로 한 방향은 곧바로 나오고, 반대 방향은 $G_i/G_{i+1}$ 이 가환이라는 조건에서 $G^{(i)}\le G_i$ 를 귀납으로 얻는다.

## 부분군과 몫의 유전

$G$ 가 가해군이면 모든 부분군과 모든 몫군이 가해군이다. 거꾸로 정규부분군 $N$ 과 몫 $G/N$ 이 둘 다 가해군이면 $G$ 도 가해군이다.

$H\le G$ 이면 $H^{(k)}\le G^{(k)}$ 이므로 부분군 쪽이 나온다. 몫 쪽은 $(G/N)^{(k)}=G^{(k)}N/N$ 에서 나온다. 확장 쪽은 $(G/N)^{(m)}=1$ 이 $G^{(m)}\le N$ 을 주고 $N^{(n)}=1$ 과 합치면 $G^{(m+n)}=1$ 이 된다.

## 멱영과 가해의 포함

멱영군은 가해군이다. 역은 성립하지 않는다.

유도열은 앞 항끼리 교환자를 잡고 하강 중심열은 앞 항과 $G$ 전체의 교환자를 잡으므로 하강 중심열이 더 천천히 줄어든다.

$G^{(k)}\le\gamma_{k+1}(G)$ 를 $k$ 에 대한 귀납으로 보인다. $k=0$ 에서 양변이 $G$ 다. $G^{(k)}\le\gamma_{k+1}(G)$ 이면 다음 부등식이 성립하고 귀납이 끝난다.

$$
G^{(k+1)}=\lbrack G^{(k)},G^{(k)}\rbrack\le\lbrack\gamma_{k+1}(G),G\rbrack=\gamma_{k+2}(G)
$$

역의 반례는 $S_3$ 다. $S_3\rhd A_3\rhd 1$ 의 몫이 $\mathbb Z/2$ 와 $\mathbb Z/3$ 이라 가해군이지만, $[A_3,S_3]=A_3$ 이므로 하강 중심열이 $A_3$ 에서 멈추고 자명군에 이르지 않는다.

## 유한 멱영군의 분해

유한군 $G$ 가 멱영군일 필요충분조건은 모든 [Sylow 부분군](sylow-theorems.md)이 정규인 것이고, 이때 $G$ 는 그 Sylow 부분군들의 직적이다.

증명은 멱영군에서 진부분군이 자기 [정규화군](normalizer.md)보다 진부분군이라는 성질에서 시작한다. Sylow 부분군 $P$ 의 정규화군 $N_G(P)$ 는 자기 정규화군이므로 이 성질에서 $N_G(P)=G$ 가 되고 $P$ 가 정규다. 소수마다 정규 Sylow 부분군이 하나씩 있고 서로 자명하게 만나므로 직적이 된다.

## 가해성의 판정 정리

[Burnside 의 pᵃqᵇ 정리](burnside-pq-theorem.md)에 따르면, 위수가 $p^aq^b$ 인 유한군은 가해군이다[^1]. 위수의 소인수가 둘 이하인 비가환 단순군은 없다는 뜻이다.

Feit 와 Thompson 의 정리에 따르면, 홀수 위수의 유한군은 가해군이다[^2]. 곧 비가환 유한 단순군의 위수는 짝수이고, [유한 단순군의 분류](finite-simple-groups.md)가 이 정리 위에서 진행됐다.

# 활용

- Galois 이론의 가해성 판정에서 쓴다. 표수 $0$ 의 체 위 다항식이 거듭제곱근으로 풀릴 필요충분조건은 분해체의 Galois 군이 가해군인 것이다. $S_5$ 가 가해가 아니므로 $5$ 차 일반 방정식에 근의 공식이 없다.
- 유한 단순군의 분류에서 합성인자의 정의와 함께 쓴다. 합성인자가 전부 소수 위수 순환군인 군이 가해군이고, 나머지 군의 합성인자에 비가환 단순군이 나타난다.
- [Lie 대수](lie-algebras.md)의 가해성과 멱영성이 같은 꼴의 유도열과 하강 중심열로 정의된다. Lie 대수의 Killing 형식 판정이 군 쪽 판정 정리의 대응물이다.
- 정수론의 [역 Galois 문제](inverse-galois-problem.md)에서 가해군은 이미 해결된 부류다. Shafarevich 가 모든 가해군이 $\mathbb Q$ 위의 Galois 군으로 실현됨을 보였다[^3].

[^1]: W. Burnside, On groups of order pᵅqᵝ, *Proceedings of the London Mathematical Society* (2) 1 (1904), 388–392. 지표 이론을 쓴 원 증명이고 뒤에 표현론을 쓰지 않는 증명도 나왔다.

[^2]: W. Feit and J. G. Thompson, Solvability of groups of odd order, *Pacific Journal of Mathematics* 13 (1963), 775–1029. 한 논문이 학술지 한 호를 채웠고 유한 단순군 분류의 출발점이 됐다.

[^3]: I. R. Shafarevich, Construction of fields of algebraic numbers with given solvable Galois group, *Izvestiya Akademii Nauk SSSR* 18 (1954), 525–578. 뒤에 2 부분군 처리의 오류가 발견되어 보정됐다.

# 연관 문서

## 선수지식

- [군](groups.md)

## 더 알아보기

### 군의 구조

- [Burnside 의 pᵃqᵇ 정리](burnside-pq-theorem.md)
- [Frattini 부분군](frattini-subgroup.md)
- [군의 증가](growth-of-groups.md)
- [Tits 대안](tits-alternative.md)

### 다른 분야의 쓰임

- [Abel–Ruffini 정리](abel-ruffini-theorem.md)
- [Barrington 정리](barrington-theorem.md)

#group_theory #algebra #field_theory
