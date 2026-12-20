# Bott 주기성

# 개요

**Bott 주기성(Bott periodicity)** 은 유니터리군과 직교군의 [호모토피군](homotopy-groups.md)이 [행렬](matrices.md)의 크기가 클 때 유니터리군에서는 주기 $2$, 직교군에서는 주기 $8$ 로 되풀이된다는 정리다. $U(n)$ 에서 단위벡터 하나를 고정하는 부분군이 $U(n-1)$ 이어서 $\pi_k(U(n))$ 은 $n$ 이 커지면 일정해지지만, 그 안정된 값이 $k$ 에 따라 어떻게 변하는지는 이것만으로 알 수 없다. Bott 는 [Morse 이론](morse-theory.md)으로 군 위의 [측지선](geodesics.md)을 세어 $\pi_k(U)\cong\pi_{k+2}(U)$ 와 $\pi_k(O)\cong\pi_{k+8}(O)$ 를 증명했고, 그 결과 안정 유니터리군의 호모토피군은 $k$ 가 홀수일 때 $\mathbb Z$, 짝수일 때 $0$ 이다.

# 직관

[Lie 군](lie-groups.md) $U(n)$ 은 $\mathbb C^n$ 의 단위벡터 하나를 고정하는 부분군이 $U(n-1)$ 이고, 단위벡터 전체가 구면 $S^{2n-1}$ 이므로 올화 $U(n-1)\to U(n)\to S^{2n-1}$ 이 있다. 구면의 낮은 차수 호모토피군이 $0$ 이어서 $\pi_k(U(n))$ 은 $n$ 이 $k$ 에 비해 크면 $n$ 에 의존하지 않는다. 그 값을 $\pi_k(U)$ 라 쓴다.

작은 차수를 직접 구한다. $U(n)$ 은 연결이므로 $\pi_0(U)=0$ 이다. [행렬식](determinants.md) $U(n)\to S^1$ 이 $\pi_1(U)\cong\mathbb Z$ 를 준다.

$\pi_2$ 는 모든 Lie 군에서 $0$ 이다. $SU(2)$ 가 구면 $S^3$ 이므로 $\pi_3(U)\cong\mathbb Z$ 다. 값이 $0,\mathbb Z,0,\mathbb Z$ 로 번갈아 나오고, Bott 주기성은 이 번갈음이 모든 차수에서 이어진다는 것이다.

직교군에서 같은 계산을 하면 $\pi_0(O)=\mathbb Z/2$ (행렬식의 부호), $\pi_1(O)=\mathbb Z/2$ (스핀 이중덮개), $\pi_2(O)=0$, $\pi_3(O)=\mathbb Z$ 이고, 그 뒤 $0,0,0,\mathbb Z$ 가 이어진 다음 처음으로 돌아온다.

# 정의

$U(n)\subset U(n+1)$ 을 왼쪽 위 블록으로 넣고 모든 $n$ 에 걸친 합집합 $U$ 를 **안정 유니터리군(stable unitary group)** 이라 한다. 같은 방식으로 $O(n)$ 들의 합집합 $O$ 를 **안정 직교군(stable orthogonal group)** 이라 한다. $U(1)=S^1$ 은 $U(2)$ 안에 $\mathrm{diag}(z,1)$ 로 들어가고, 직관 절의 $\pi_k(U)$ 는 이 합집합의 호모토피군이다.

점 붙은 공간 $X$ 의 **고리공간(loop space)** $\Omega X$ 는 밑점에서 시작해 밑점으로 돌아오는 고리 전체의 공간이고, $\pi_k(\Omega X)\cong\pi_{k+1}(X)$ 다. 원 $S^1$ 의 고리공간은 감는 수마다 성분 하나가 있고 각 성분이 축약 가능해 $\Omega S^1\simeq\mathbb Z$ 다. $BU$ 와 $BO$ 는 각각 $U$ 와 $O$ 의 [분류공간](classifying-spaces.md)이고 $\Omega BG\simeq G$ 를 만족한다.

# 성질

## 주기성 정리

Bott 는 1959 년에 다음 두 [호모토피 동치](homotopy-equivalence.md)가 존재함을 증명했다[^1].

$$
\begin{gathered}
\Omega U\simeq\mathbb Z\times BU\cr
\Omega^7O\simeq\mathbb Z\times BO
\end{gathered}
$$

$k\ge 2$ 에서 첫 동치로 다음 동형이 성립한다.

$$
\pi_k(U)\cong\pi_{k-1}(\Omega U)\cong\pi_{k-1}(BU)\cong\pi_{k-2}(U)
$$

그러므로 유니터리군의 주기는 $2$ 이고, 같은 계산으로 $\Omega^8BO\simeq\mathbb Z\times BO$ 에서 직교군의 주기 $8$ 이 나온다. 호모토피군은 아래 주기표를 따른다.

| k mod 8 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| U 의 호모토피군 | $0$ | $\mathbb Z$ | $0$ | $\mathbb Z$ | $0$ | $\mathbb Z$ | $0$ | $\mathbb Z$ |
| O 의 호모토피군 | $\mathbb Z/2$ | $\mathbb Z/2$ | $0$ | $\mathbb Z$ | $0$ | $0$ | $0$ | $\mathbb Z$ |

Bott 의 증명은 $SU(2m)$ 위의 항등원에서 $-I$ 로 가는 경로 공간에 에너지 범함수의 Morse 이론을 쓰는 데서 시작한다. 가장 짧은 측지선들의 공간이 [Grassmann 다양체](grassmannian.md) $\mathrm{Gr}(m,2m)$ 이고, 다른 임계점의 지표가 크게 자라므로 낮은 차수에서는 경로 공간과 이 Grassmann 다양체가 같은 호모토피군을 갖는다. $m\to\infty$ 의 극한이 $\Omega SU\simeq BU$ 다.

## K 이론의 주기성

복소 [벡터다발](vector-bundles.md)의 안정 동형류는 $BU$ 로 가는 사상의 호모토피류이므로 콤팩트 $X$ 에서 $K(X)=\lbrack X,\mathbb Z\times BU\rbrack$ 다. 주기성은 축약 K 군의 다음 동형이 된다.

$$
\widetilde K(\Sigma^2X)\cong\widetilde K(X)
$$

구면에서는 $\widetilde K(S^{n})$ 이 $n$ 이 짝수이면 $\mathbb Z$, 홀수이면 $0$ 이다. Atiyah 와 Bott 는 이 동형을 $X\times S^2$ 위의 다발을 붙이는 함수(clutching function)로 직접 증명했다[^2]. 실 K 이론 $\widetilde{KO}(S^n)$ 은 $n\equiv 0,1,2,4\pmod 8$ 에서 $\mathbb Z,\mathbb Z/2,\mathbb Z/2,\mathbb Z$ 이고 나머지에서 $0$ 이다.

## Clifford 대수와 대응

실 [Clifford 대수](clifford-algebras.md) $\mathrm{Cl}(n)$ 의 꼴은 $n$ 에 대해 주기 $8$ 로 되풀이되고, Atiyah–Bott–Shapiro 는 $\widetilde{KO}(S^n)$ 을 Clifford 가군의 [Grothendieck 군](grothendieck-group.md)의 몫으로 적었다[^3]. 실 Bott 주기성의 주기 $8$ 이 Clifford 대수의 주기 $8$ 과 같은 것이다.

# 활용

- 구면 위의 다발. 계수가 큰 복소 벡터다발이 $S^k$ 위에 몇 가지인지는 $\pi_{k-1}(U)$ 이므로 $k$ 가 짝수이면 $\mathbb Z$, 홀수이면 하나다.
- [Hopf 불변량](hopf-invariant.md) $1$ 문제. Adams 와 Atiyah 는 K 이론의 [Adams 연산](adams-operations.md)으로 Hopf 불변량이 $1$ 인 사상이 $S^3\to S^2$, $S^7\to S^4$, $S^{15}\to S^8$ 의 세 차원에만 있음을 보였다. 이 계산이 Bott 주기성으로 정한 $\widetilde K(S^{2n})$ 의 생성원을 쓴다.
- [지표 정리](index-theorem.md)의 위상적 지표는 K 이론의 Thom 동형과 Bott 주기성으로 정의된다. [작용소 K 이론](operator-k-theory.md)에서 같은 주기성이 $C^\ast$ 대수의 $K_0$ 과 $K_1$ 을 잇는다.

[^1]: R. Bott, "The stable homotopy of the classical groups", *Annals of Mathematics* 70 (1959), 313–337.

[^2]: M. F. Atiyah, R. Bott, "On the periodicity theorem for complex vector bundles", *Acta Mathematica* 112 (1964), 229–247.

[^3]: M. F. Atiyah, R. Bott, A. Shapiro, "Clifford modules", *Topology* 3 (1964), suppl. 1, 3–38.

# 연관 문서

## 선수지식

- [Lie 군](lie-groups.md)
- [분류공간](classifying-spaces.md)

## 더 알아보기

- [Adams 연산](adams-operations.md)
- [J 준동형](j-homomorphism.md)

#algebraic_topology #topology #differential_geometry
