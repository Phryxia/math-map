# Chern–Simons 이론

# 개요

**Chern–Simons 작용(Chern–Simons action)** 은 3 차원 [다양체](manifolds.md) 위에서 계량 없이 정의되는 [접속](connection.md)의 범함수다[^1]. 3 차원 공간 안의 매듭에 수를 매기되 공간을 늘이거나 휘어도 그 수가 바뀌지 않게 하려면, 길이나 각도를 재는 계량을 쓰지 않는 식이 있어야 한다. Chern–Simons 작용은 접속과 그 미분의 곱으로 3 형식을 짜서 적분해 이런 식을 만들고, 이 작용으로 세운 양자장론에서 매듭과 3 다양체의 불변량을 얻는다.

# 직관

3 차원 다양체 $M$ 에서 계량을 쓰지 않고 접속의 불변량을 만들려고 한다. 계량 없이 적분되는 것은 [미분형식](differential-forms.md)이고 $M$ 에서 적분되는 것은 3 형식이다. 접속 $A$ 와 [곡률](curvature.md) $F=dA+A\wedge A$ 로 짜는 게이지 불변식 가운데 차수가 가장 낮은 것은 4 형식 $\mathrm{tr}(F\wedge F)$ 이고, 이것은 $M$ 에서 적분되지 않는다.

$\mathrm{tr}(F\wedge F)$ 는 닫혀 있으므로 $A$ 가 전역적으로 정의되는 곳에서 원시함수를 갖는다. 계산하면 원시함수가 $\mathrm{tr}(A\wedge dA+(2/3)A\wedge A\wedge A)$ 이고, 이 3 형식을 $M$ 에서 적분하면 다음 수가 나온다.

$$
\mathrm{CS}(A)=\frac1{8\pi^2}\int_M\mathrm{tr}\Big(A\wedge dA+\frac23A\wedge A\wedge A\Big)
$$

3 형식을 3 차원 다양체 위에서 적분하는 것뿐이라 계량이 들어갈 곳이 없다. 원시함수는 $F$ 가 아니라 $A$ 로 적혀 있어 게이지 변환에서 값이 변하고, 변하는 양은 정수다.

# 정의

## 접속과 곡률

$G$ 를 콤팩트 단순 [Lie 군](lie-groups.md), $P\to M$ 을 주 $G$ 다발이라 하자. 3 차원 다양체 위에서 $G=\mathrm{SU}(n)$ 이면 모든 주다발이 자명하므로 접속을 전역적으로 $\mathfrak g$ 값 1 형식 $A\in\Omega^1(M,\mathfrak g)$ 로 쓸 수 있다. 곡률은 다음 2 형식이다.

$$
F=dA+A\wedge A\in\Omega^2(M,\mathfrak g)
$$

게이지군 $\mathcal G=\mathrm{Map}(M,G)$ 는 $A\mapsto A^g=g^{-1}Ag+g^{-1}dg$ 로 작용한다. $G=\mathrm U(1)$ 이면 $A$ 는 순허수 값 1 형식이고 $A\wedge A=0$ 이므로 $F=dA$ 다.

## 작용과 변분

**Chern–Simons 작용** 은 직관 절의 다음 식이다.

$$
\mathrm{CS}(A)=\frac1{8\pi^2}\int_M\mathrm{tr}\Big(A\wedge dA+\frac23A\wedge A\wedge A\Big)
$$

$A$ 는 $G$ [주다발](principal-bundles.md) 위의 접속, 곧 [Lie 대수](lie-algebras.md) 값을 갖는 1 형식이다. 이 작용으로 세운 3 차원 위상적 장론이 **Chern–Simons 이론(Chern–Simons theory)** 이다. $G=\mathrm U(1)$ 이면 삼차항이 사라져 $\mathrm{CS}(A)$ 는 $A\wedge dA$ 의 적분을 $8\pi^2$ 으로 나눈 값이다.

경계가 없을 때 변분은 다음 식이다.

$$
\delta\thinspace\mathrm{CS}(A)=\frac1{4\pi^2}\int_M\mathrm{tr}(\delta A\wedge F)
$$

임계점은 $F=0$ 인 평탄 접속이다. 평탄 접속은 홀로노미로 결정되므로, 게이지류의 모듈라이 $\mathcal M(M,G)$ 는 표현 $\pi_1(M)\to G$ 전체를 $G$ 의 켤레로 나눈 공간과 같다.

## 평탄 접속의 CS 불변량

평탄 접속 $\alpha$ 에서 $\mathrm{CS}(\alpha)\in\mathbb R/\mathbb Z$ 는 게이지류만으로 정해지는 수다. 이것이 **Chern–Simons 불변량(Chern–Simons invariant)** 이며 $M$ 과 $\pi_1(M)$ 의 표현이 함께 결정한다.

[렌즈 공간](lens-spaces.md)에서는 명시적이다. $\pi_1(L(p,1))=\mathbb Z/p$ 의 $\mathrm{SU}(2)$ 표현은 생성원을 $\mathrm{diag}(e^{2\pi ib/p},e^{-2\pi ib/p})$ 로 보내는 것들이고 $b$ 와 $p-b$ 가 켤레라 같은 접속을 준다. 그 CS(Chern–Simons) 값은 다음 식으로 주어진다.

$$
\mathrm{CS}(\rho_b)=-\frac{b^2}{p}\pmod 1
$$

분모가 $p$ 인 유리수만 나온다. $p=5$ 이면 $b=1,2$ 에서 $-1/5$ 와 $-4/5$, 곧 $4/5$ 와 $1/5$ 다.

## Wilson 고리

매듭 $K\subset M$ 과 $G$ 의 표현 $R$ 에 대해 **Wilson 고리(Wilson loop)** 는 $K$ 를 따르는 홀로노미를 표현 $R$ 에서 취한 다음 대각합이다.

$$
W_R(K)=\mathrm{tr}\thinspace R\Big(\mathcal P\exp\oint_KA\Big)
$$

$\mathcal P\exp$ 는 경로순서 지수함수(path-ordered exponential)이고, $K$ 를 따라 $A$ 를 적분해 얻는 홀로노미를 뜻한다. 게이지 변환에서 홀로노미가 켤레로 변하므로 대각합은 변하지 않는다.

# 성질

## 레벨 양자화

게이지 변환 $A\mapsto A^g$ 에서 $\mathrm{CS}(A^g)-\mathrm{CS}(A)$ 는 정수이고, $G=\mathrm{SU}(2)$ 이면 그 값이 $-\deg(g)$ 다.

증명은 다음 식을 직접 계산하는 것이다[^2].

$$
\mathrm{CS}(A^g)=\mathrm{CS}(A)-\frac1{24\pi^2}\int_M\mathrm{tr}\big((g^{-1}dg)^{\wedge3}\big)
$$

마지막 항은 $A$ 를 포함하지 않고 사상 $g:M\to G$ 만 본다. $G=\mathrm{SU}(2)\cong S^3$ 이면 그 적분이 $g$ 의 권선수 $\lbrack g\rbrack\in\pi_3(\mathrm{SU}(2))=\mathbb Z$ 와 같다.

$\mathrm{CS}(A)$ 는 [실수](real-numbers.md)로서는 게이지 불변이 아니고 $\mathbb R/\mathbb Z$ 값으로만 정해진다. 물리에서 쓰는 것은 $e^{2\pi ik\thinspace\mathrm{CS}(A)}$ 이고 $k$ 가 정수이면 이것이 게이지 불변이다. 레벨(level) $k$ 가 정수여야 하는 것은 $\pi_3(G)=\mathbb Z$ 에서 나온다.

$\partial W=M$ 인 4 차원 다양체 $W$ 를 채우면, Stokes 정리로 $\mathrm{CS}(A)$ 는 $W$ 위의 $\mathrm{tr}(F\wedge F)$ 의 적분을 $8\pi^2$ 으로 나눈 값과 같다. $W$ 를 고르는 방법이 여럿이고 두 선택의 차이는 닫힌 4 차원 다양체 위의 $\mathrm{tr}(F\wedge F)$ 적분, 곧 2 차 Chern 수이므로 정수다. 같은 정수 애매함이 이 표현에서도 나온다.

## Abel 판과 이음수

$G=\mathrm U(1)$ 이면 정의 절의 작용이 $A$ 의 이차식이다. Wilson 고리 두 개의 상관함수가 다음 식으로 이음수(linking number)를 준다.

$$
\big\langle W_{n_1}(K_1)W_{n_2}(K_2)\big\rangle=\exp\Big(\frac{2\pi i\thinspace n_1n_2}{k}\mathrm{lk}(K_1,K_2)\Big)
$$

[이차형식](quadratic-forms.md)의 적분이라 Gauss 적분으로 정확히 계산되고 결과가 Gauss 의 이음수 적분이다. 비가환 $G$ 에서는 $A\wedge A\wedge A$ 항 때문에 섭동전개의 각 차수가 Vassiliev 불변량을 주고, 이음수가 그 전개의 1 차 항이다.

## 임계값의 이산성과 점근

평탄 접속의 모듈라이 $\mathcal M(M,G)$ 는 연결 성분이 유한 개이고 $\mathrm{CS}$ 는 성분마다 상수이므로, 임계값 $\mathrm{CS}(\alpha)$ 는 유한 개다. 다음 경로적분에 [정상위상법](stationary-phase.md)을 적용한다.

$$
Z_k(M)=\int\mathcal DA\thinspace e^{2\pi ik\thinspace\mathrm{CS}(A)}
$$

그러면 $k\to\infty$ 의 점근이 임계점마다 한 항이고 각 항의 위상이 $e^{2\pi ik\thinspace\mathrm{CS}(\alpha)}$ 다. 렌즈 공간 $L(p,1)$ 에서는 $\mathrm{CS}(\alpha)$ 가 분모 $p$ 의 유리수이므로 위상이 $k$ 에 대해 주기 $p$ 로 순환하며, 렌즈 공간의 [Reshetikhin–Turaev 불변량](reshetikhin-turaev.md)이 $k$ 에 따라 진동한다.

## 경계와 등각장론

$M$ 에 경계가 있으면 $\delta\thinspace\mathrm{CS}$ 의 [부분적분](integration-by-parts.md)에서 경계항이 남아 작용이 게이지 불변이 아니다. 이 결함을 고치려면 경계에 자유도를 두어야 하고 그것이 [Wess–Zumino–Witten 모형](wess-zumino-witten.md)이다. 3 차원 벌크와 2 차원 경계가 짝을 이루는 구조가 벌크-경계 대응의 가장 오래된 예이며, Reshetikhin–Turaev 구성에서 $\Delta_+/\mathcal D=e^{2\pi ic/8}$ 의 $c$ 가 경계 등각장론의 중심 전하다.

## 엄밀함의 범위

[측도](measure.md) $\mathcal DA$ 가 없으므로 경로적분 자체는 수학적으로 정의되지 않았다.

- 작용, 게이지 변환 공식, 레벨 양자화, 평탄 접속의 CS 불변량은 완전히 엄밀하다.
- 분배함수와 Wilson 고리 기댓값은 정의되지 않았다.

후자를 대신하는 것이 Reshetikhin–Turaev 의 대수적 구성이며, 물리가 예언한 답을 다른 방법으로 정의한 뒤 둘이 맞는지를 묻는 것이 [Witten 점근 추측](witten-asymptotics.md)이다.

# 활용

## Jones 다항식

작용에 계량이 없으므로 분배함수와 Wilson 고리 기댓값도 계량에 의존하지 않는다. $\langle W_R(K)\rangle$ 은 $K$ 를 연속적으로 움직여도 변하지 않아 동위류의 [매듭 불변량](knot-invariants.md)이 된다. $G=\mathrm{SU}(2)$ 와 2 차원 표현 $R$ 에서 이 기댓값이 $q=e^{2\pi i/(k+2)}$ 를 변수로 하는 [Jones 다항식](jones-polynomial.md)이고, Witten 이 Jones 다항식의 3 차원적 정의를 이렇게 주었다.

## Gauss 이음수 적분

$\mathrm U(1)$ 이론에 쓰이는 이음수 적분은 다음 식이다.

$$
\mathrm{lk}(K_1,K_2)=\frac1{4\pi}\oint_{K_1}\oint_{K_2}\frac{(\mathbf r_1-\mathbf r_2)\cdot(d\mathbf r_1\times d\mathbf r_2)}{|\mathbf r_1-\mathbf r_2|^3}
$$

좌변은 정수이고 우변은 매끄러운 함수의 이중적분이다.

Hopf 링크에서 값이 $\pm1$, 풀린 두 원에서 $0$, [원환면](torus.md) 위를 두 번 감는 쌍에서 $\pm2$ 이고 부호는 곡선의 방향 규약이 정한다.

이 적분은 차수 사상의 적분 표현이다. 사상 $T^2\to S^2$ 인 $(s,t)\mapsto(\mathbf r_1-\mathbf r_2)/|\mathbf r_1-\mathbf r_2|$ 가 구면의 부피형식을 당겨 온 것이 피적분함수이고, 그 적분이 사상의 차수다. 차수가 연속 변형에 불변이므로 곡선을 어떻게 매개화해도 같은 정수가 나온다.

## 양자 불변량과 2 차 특성류

- 임계점의 CS 값이 양자 불변량의 점근 위상으로 나타나는 것이 Witten 점근 추측이다.
- $\pi_3(G)=\mathbb Z$ 가 레벨을 양자화하듯 경계 이론의 레벨이 [아핀 Lie 대수](affine-lie-algebras.md)의 표현론을 유한하게 만들고, [모듈러 텐서범주](modular-tensor-categories.md)의 단순대상이 유한개가 된다.
- 4 차원에서 한 차원 내려 3 차원 작용을 얻는 조작은 임의의 [특성류](characteristic-classes.md)에 대해 가능하며 그렇게 얻는 부류가 2 차 특성류(secondary characteristic class)다.

[^1]: 원전은 S.-S. Chern–J. Simons, *Characteristic forms and geometric invariants*, Ann. of Math. 99 (1974). 물리적 해석과 매듭 이론으로 잇는 연결은 E. Witten, *Quantum field theory and the Jones polynomial*, Comm. Math. Phys. 121 (1989).

[^2]: 레벨 양자화와 게이지 변환 공식의 표준적 서술은 M. Nakahara, *Geometry, Topology and Physics* (2003), 11 장. Abel 판과 이음수의 관계는 A. Polyakov, *Fermi-Bose transmutations induced by gauge fields*, Mod. Phys. Lett. A3 (1988).

# 연관 문서

## 선수지식

- [de Rham 코호몰로지](de-rham-cohomology.md)
- [Lie 군](lie-groups.md)

## 더 알아보기

- [Witten 점근 추측과 Ohtsuki 급수](witten-asymptotics.md)
- [Wess–Zumino–Witten 모형](wess-zumino-witten.md)
- [Casson 불변량](casson-invariant.md)

#differential_geometry #algebraic_topology #topology
