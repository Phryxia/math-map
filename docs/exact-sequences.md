# 완전열

# 개요

**완전열(exact sequence)** 은 사상들을 이어 놓은 사슬 가운데, 각 위치에서 들어오는 사상의 상과 나가는 사상의 핵이 같은 것이다. 정수를 $3$ 배 하는 사상 $\mathbb Z\to\mathbb Z$ 와 $3$ 으로 나눈 나머지를 주는 사상 $\mathbb Z\to\mathbb Z/3$ 을 이으면, $3$ 의 배수가 정확히 나머지 $0$ 으로 가는 수다. 이 사슬은 큰 대상 $\mathbb Z$ 가 작은 두 대상으로 어떻게 쪼개지는지를 적는다. 완전열은 이런 쪼갬을 한 줄로 적어, 차원이나 크기의 덧셈 공식과 쪼갬이 깨지는 정도를 계산한다.

# 직관

[선형사상](linear-maps.md) $f:V\to W$ 에서 $\dim V=\dim\ker f+\dim\mathrm{im}\thinspace f$ 다. 사상 하나에서는 이 등식으로 차원을 센다. 사상이 둘 이상 이어질 때도 같은 셈을 하려 한다.

사상 $f:U\to V$ 와 $g:V\to W$ 를 이어 $g\circ f=0$ 을 요구하면 $\mathrm{im}\thinspace f\subset\ker g$ 다. $U=\mathbb R$, $V=\mathbb R^2$, $W=\mathbb R$ 에 $f(t)=(t,0)$ 과 $g(x,y)=y$ 를 두면 $\mathrm{im}\thinspace f=\lbrace(t,0):t\in\mathbb R\rbrace$ 이고 $\ker g$ 도 같은 집합이다. $f$ 가 단사이고 $g$ 가 전사이므로 $\dim V=\dim U+\dim W$ 로 $2=1+1$ 이 성립한다.

같은 $f$ 에 $g(x,y)=0$ 을 두면 셈이 어긋난다. $\ker g=\mathbb R^2$ 이고 $\mathrm{im}\thinspace f$ 는 1 차원이므로 둘이 같지 않고, $\dim U+\dim W=1+1$ 은 $\dim V=2$ 를 맞히지만 $g$ 가 전사가 아니어서 우연이다. 어긋난 양은 몫 $\ker g/\mathrm{im}\thinspace f$ 이고 이 예에서 1 차원이다.

각 위치에서 상과 핵이 같기를 요구한 사슬이 완전열이고, 그때 차원의 교대합이 $0$ 이 된다. 요구하지 않으면 위치마다 $\ker/\mathrm{im}$ 이 남고, 그 몫들이 [호몰로지](homology.md)다.

# 정의

환 $R$ 위의 가군과 $R$ 준동형으로 된 다음 사슬을 생각한다.

$$
\cdots\to M_{n+1}\xrightarrow{d_{n+1}}M_n\xrightarrow{d_n}M_{n-1}\to\cdots
$$

이 사슬이 위치 $n$ 에서 **완전(exact)** 하다는 것은 $\mathrm{im}\thinspace d_{n+1}=\ker d_n$ 이라는 뜻이다. **완전열** 은 모든 위치에서 완전한 사슬이다.

개요의 $\mathbb Z\xrightarrow{3}\mathbb Z\to\mathbb Z/3$ 은 가운데 위치에서 완전하다. 앞 사상의 상은 $3$ 의 배수 전체이고 뒤 사상의 핵도 $3$ 의 배수 전체다. 직관 절의 $f(t)=(t,0)$, $g(x,y)=0$ 은 $\mathrm{im}\thinspace f\ne\ker g$ 이므로 $V$ 위치에서 완전하지 않다.

## 짧은 완전열

**짧은 완전열(short exact sequence)** 은 다음 꼴의 완전열이다.

$$
0\to A\xrightarrow{f}B\xrightarrow{g}C\to 0
$$

양 끝의 $0$ 이 단사성과 전사성을 적는다. 왼쪽 $0\to A$ 다음 위치의 완전성이 $\ker f=0$ 이고, 오른쪽 $C\to 0$ 앞 위치의 완전성이 $\mathrm{im}\thinspace g=C$ 다. 그래서 이 열이 완전할 필요충분조건은 $f$ 가 단사, $g$ 가 전사, $\mathrm{im}\thinspace f=\ker g$ 라는 것이다.

$0\to\mathbb Z\xrightarrow{3}\mathbb Z\to\mathbb Z/3\to 0$ 이 짧은 완전열이다. 직관 절의 $f(t)=(t,0)$, $g(x,y)=y$ 로 만든 $0\to\mathbb R\to\mathbb R^2\to\mathbb R\to 0$ 도 그렇다.

## 분할

짧은 완전열에 $g\circ s=\mathrm{id}_C$ 인 준동형 $s:C\to B$ 가 있으면 그 열을 **분할 완전열(split exact sequence)** 이라 한다.

$0\to\mathbb R\to\mathbb R^2\to\mathbb R\to 0$ 은 $s(y)=(0,y)$ 로 분할된다. $0\to\mathbb Z\xrightarrow{3}\mathbb Z\to\mathbb Z/3\to 0$ 은 분할되지 않는다. $s:\mathbb Z/3\to\mathbb Z$ 가 $1$ 을 $x$ 로 보내면 $3x=s(3)=s(0)=0$ 이므로 $x=0$ 이고, $g\circ s=0$ 이 항등사상이 될 수 없다.

# 성질

## 부분가군과 몫가군

짧은 완전열 $0\to A\xrightarrow{f}B\xrightarrow{g}C\to 0$ 에서 $f$ 는 $A$ 를 $B$ 의 부분가군 $f(A)$ 와 동형으로 보내고, $g$ 는 $C$ 를 몫 $B/f(A)$ 와 동형으로 만든다. 첫째는 $f$ 가 단사라는 데서 나오고, 둘째는 $g$ 가 전사이고 $\ker g=f(A)$ 라는 데에 동형 정리를 쓰면 나온다.

## 덧셈 공식

짧은 완전열 $0\to A\to B\to C\to 0$ 에서, 유한차원 벡터공간이면 $\dim B=\dim A+\dim C$ 이고 유한 아벨군이면 $\vert B\vert=\vert A\vert\cdot\vert C\vert$ 다. 몫가군의 성질에서 바로 나온다.

유한 길이의 완전열 $0\to V_1\to\cdots\to V_n\to 0$ 에서 차원은 다음 등식을 만족한다.

$$
\sum(-1)^i\dim V_i=0
$$

합은 $i=1,\dots,n$ 에 걸친다. 증명은 길이에 대한 귀납법으로 한다. $V_2\to V_3$ 의 상을 $K$ 라 하면 열이 짧은 완전열 $0\to V_1\to V_2\to K\to 0$ 과 길이가 하나 짧은 완전열 $0\to K\to V_3\to\cdots\to V_n\to 0$ 으로 쪼개진다.

## 분할 판정

가군의 짧은 완전열에서 다음 세 조건은 서로 동치다.

- 열이 분할된다.
- $r:B\to A$ 가 있어 $r\circ f=\mathrm{id}_A$ 다.
- $B\cong A\oplus C$ 이고 그 동형이 $f$ 와 $g$ 와 양립한다.

벡터공간의 짧은 완전열은 모두 분할된다. 가군에서는 그렇지 않다. $0\to\mathbb Z\xrightarrow{2}\mathbb Z\to\mathbb Z/2\to 0$ 은 분할되지 않는다. $\mathbb Z$ 에는 위수 $2$ 의 원소가 없으므로 $\mathbb Z\cong\mathbb Z\oplus\mathbb Z/2$ 가 불가능하다.

## 뱀 보조정리

[사슬 복합체](chain-complexes.md)의 짧은 완전열 $0\to A_\bullet\to B_\bullet\to C_\bullet\to 0$ 이 주어지면, 연결 준동형 $\partial:H_n(C_\bullet)\to H_{n-1}(A_\bullet)$ 가 있어 다음 열이 완전열이다[^1].

$$
\cdots\to H_n(A_\bullet)\to H_n(B_\bullet)\to H_n(C_\bullet)\xrightarrow{\partial}H_{n-1}(A_\bullet)\to\cdots
$$

연결 준동형은 $C_n$ 의 사이클을 $B_n$ 으로 올리고 미분한 뒤 $A_{n-1}$ 로 내리는 것이고, 올리는 방법에 의존하지 않는다.

## 함자의 완전성

함자 $F$ 가 모든 짧은 완전열을 짧은 완전열로 보내면 **완전**하다고 한다. $0\to F(A)\to F(B)\to F(C)$ 까지만 완전하면 왼쪽 완전, $F(A)\to F(B)\to F(C)\to 0$ 까지만 완전하면 오른쪽 완전이다.

$\mathrm{Hom}(X,-)$ 는 왼쪽 완전이고 $-\otimes N$ 은 오른쪽 완전이다. [유도 함자](derived-functors.md)는 완전성이 깨지는 정도를 재고, 그 값이 Ext 와 Tor 다.

[^1]: Charles A. Weibel, *An Introduction to Homological Algebra*, Cambridge University Press, 1994, 1 장. 완전열, 뱀 보조정리, 함자의 완전성이 여기 있다.

# 활용

- **위상불변량.** 공간의 쌍이나 덮개가 사슬 복합체의 짧은 완전열을 주고, 뱀 보조정리(snake lemma)가 그것을 호몰로지의 긴 완전열로 옮긴다. [Mayer–Vietoris 완전열](mayer-vietoris.md)이 두 열린집합의 호몰로지에서 합집합의 호몰로지를 계산하는 꼴이다.
- **군의 확대.** 군의 짧은 완전열 $1\to N\to G\to Q\to 1$ 이 $G$ 를 $N$ 과 $Q$ 의 확대로 적는다. 분할되는 경우가 반직곱이고, 분할되지 않는 확대의 분류가 [군 코호몰로지](group-cohomology.md)의 2 차 코호몰로지다.
- **타원곡선의 계수.** 하강법은 유리점의 군을 완전열에 넣어 [Selmer 군](selmer-tate-shafarevich.md)과 Shafarevich–Tate 군 사이의 관계로 적는다. 완전열의 한 위치가 계산 가능하면 다른 위치의 크기가 제한된다.
- **가군의 분해.** 사영분해는 사영가군으로 짜인 완전열로 가군을 덮는 것이고, 유도 함자의 계산이 그 분해 위에서 이뤄진다.

# 연관 문서

## 선수지식

- [가군](modules.md)

## 더 알아보기

- [사슬 복합체](chain-complexes.md)
- [Mayer–Vietoris 완전열](mayer-vietoris.md)

#algebra #ring_theory #algebraic_topology
